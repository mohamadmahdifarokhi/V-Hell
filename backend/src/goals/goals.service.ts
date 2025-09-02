import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Goal, GoalDocument, GoalStatus, Milestone } from '../database/schemas';
import { UsersService } from '../users/users.service';
import { CreateGoalDto } from './dto/create-goal.dto';
import { UpdateGoalDto } from './dto/update-goal.dto';

@Injectable()
export class GoalsService {
  constructor(
    @InjectModel(Goal.name) private goalModel: Model<GoalDocument>,
    private usersService: UsersService,
  ) {}

  async create(createGoalDto: CreateGoalDto, userId: string): Promise<GoalDocument> {
    // Validate charity amount if accountability type is charity
    if (createGoalDto.accountabilityType === 'charity' && !createGoalDto.charityAmount) {
      throw new BadRequestException('Charity amount is required for charity accountability type');
    }

    const goal = new this.goalModel({
      ...createGoalDto,
      userId: new Types.ObjectId(userId),
      startDate: new Date(createGoalDto.startDate),
      endDate: new Date(createGoalDto.endDate),
      milestones: createGoalDto.milestones.map(milestone => ({
        ...milestone,
        dueDate: new Date(milestone.dueDate),
      })),
    });

    const savedGoal = await goal.save();

    // Update user's charity pledged amount if applicable
    if (createGoalDto.accountabilityType === 'charity' && createGoalDto.charityAmount) {
      await this.usersService.updateCharityStats(userId, createGoalDto.charityAmount, 0);
    }

    return savedGoal;
  }

  async findAll(userId?: string, status?: GoalStatus): Promise<GoalDocument[]> {
    const filter: any = {};
    if (userId) {
      filter.userId = new Types.ObjectId(userId);
    }
    if (status) {
      filter.status = status;
    }

    return this.goalModel
      .find(filter)
      .populate('userId', 'username firstName lastName reputationScore')
      .sort({ createdAt: -1 });
  }

  async findOne(id: string): Promise<GoalDocument> {
    const goal = await this.goalModel
      .findById(id)
      .populate('userId', 'username firstName lastName reputationScore');
    
    if (!goal) {
      throw new NotFoundException('Goal not found');
    }
    
    return goal;
  }

  async update(id: string, updateGoalDto: UpdateGoalDto, userId: string): Promise<GoalDocument> {
    const goal = await this.findOne(id);
    
    // Check if user owns the goal
    if (goal.userId.toString() !== userId) {
      throw new BadRequestException('You can only update your own goals');
    }

    // Prevent updating completed or failed goals
    if (goal.status === GoalStatus.COMPLETED || goal.status === GoalStatus.FAILED) {
      throw new BadRequestException('Cannot update completed or failed goals');
    }

    const updatedGoal = await this.goalModel.findByIdAndUpdate(
      id,
      {
        ...updateGoalDto,
        ...(updateGoalDto.startDate && { startDate: new Date(updateGoalDto.startDate) }),
        ...(updateGoalDto.endDate && { endDate: new Date(updateGoalDto.endDate) }),
        ...(updateGoalDto.milestones && {
          milestones: updateGoalDto.milestones.map(milestone => ({
            ...milestone,
            dueDate: new Date(milestone.dueDate),
          })),
        }),
      },
      { new: true }
    );

    return updatedGoal;
  }

  async remove(id: string, userId: string): Promise<void> {
    const goal = await this.findOne(id);
    
    // Check if user owns the goal
    if (goal.userId.toString() !== userId) {
      throw new BadRequestException('You can only delete your own goals');
    }

    // Prevent deleting completed or failed goals
    if (goal.status === GoalStatus.COMPLETED || goal.status === GoalStatus.FAILED) {
      throw new BadRequestException('Cannot delete completed or failed goals');
    }

    await this.goalModel.findByIdAndDelete(id);
  }

  async completeGoal(id: string, userId: string, evidence?: string): Promise<GoalDocument> {
    const goal = await this.findOne(id);
    
    if (goal.userId.toString() !== userId) {
      throw new BadRequestException('You can only complete your own goals');
    }

    if (goal.status !== GoalStatus.ACTIVE) {
      throw new BadRequestException('Only active goals can be completed');
    }

    const updatedGoal = await this.goalModel.findByIdAndUpdate(
      id,
      {
        status: GoalStatus.COMPLETED,
        completedAt: new Date(),
        evidence,
      },
      { new: true }
    );

    // Update user stats
    await this.usersService.updateGoalStats(userId, 1, 0);

    return updatedGoal;
  }

  async failGoal(id: string, userId: string): Promise<GoalDocument> {
    const goal = await this.findOne(id);
    
    if (goal.userId.toString() !== userId) {
      throw new BadRequestException('You can only fail your own goals');
    }

    if (goal.status !== GoalStatus.ACTIVE) {
      throw new BadRequestException('Only active goals can be failed');
    }

    const updatedGoal = await this.goalModel.findByIdAndUpdate(
      id,
      {
        status: GoalStatus.FAILED,
        failedAt: new Date(),
      },
      { new: true }
    );

    // Update user stats
    await this.usersService.updateGoalStats(userId, 0, 1);

    // Handle charity payment if applicable
    if (goal.accountabilityType === 'charity' && goal.charityAmount) {
      await this.usersService.updateCharityStats(userId, 0, goal.charityAmount);
    }

    return updatedGoal;
  }

  async getPublicGoals(limit: number = 20): Promise<GoalDocument[]> {
    return this.goalModel
      .find({ isPublic: true, status: GoalStatus.ACTIVE })
      .populate('userId', 'username firstName lastName reputationScore')
      .sort({ createdAt: -1 })
      .limit(limit);
  }

  async getGoalsNeedingReview(): Promise<GoalDocument[]> {
    const now = new Date();
    return this.goalModel
      .find({
        status: GoalStatus.ACTIVE,
        endDate: { $lte: now },
        reviewCount: 0,
      })
      .populate('userId', 'username firstName lastName reputationScore');
  }
}
