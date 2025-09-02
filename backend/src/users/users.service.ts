import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument, AccountabilityType } from '../database/schemas';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  async findById(id: string): Promise<UserDocument> {
    return this.userModel.findById(id);
  }

  async findByTelegramId(telegramId: string): Promise<UserDocument> {
    return this.userModel.findOne({ telegramId });
  }

  async updateReputation(userId: string, change: number): Promise<UserDocument> {
    return this.userModel.findByIdAndUpdate(
      userId,
      { $inc: { reputationScore: change } },
      { new: true }
    );
  }

  async updateCharityStats(userId: string, pledged: number, paid: number): Promise<UserDocument> {
    return this.userModel.findByIdAndUpdate(
      userId,
      { 
        $inc: { 
          totalCharityPledged: pledged,
          totalCharityPaid: paid 
        } 
      },
      { new: true }
    );
  }

  async updateGoalStats(userId: string, completed: number, failed: number): Promise<UserDocument> {
    return this.userModel.findByIdAndUpdate(
      userId,
      { 
        $inc: { 
          goalsCompleted: completed,
          goalsFailed: failed 
        } 
      },
      { new: true }
    );
  }

  async updateReviewStats(userId: string, reviewsCompleted: number): Promise<UserDocument> {
    return this.userModel.findByIdAndUpdate(
      userId,
      { $inc: { reviewsCompleted } },
      { new: true }
    );
  }

  async updatePreferences(userId: string, accountabilityTypes: AccountabilityType[]): Promise<UserDocument> {
    return this.userModel.findByIdAndUpdate(
      userId,
      { preferredAccountabilityTypes: accountabilityTypes },
      { new: true }
    );
  }

  async getLeaderboard(limit: number = 10): Promise<UserDocument[]> {
    return this.userModel
      .find({ isActive: true })
      .sort({ reputationScore: -1 })
      .limit(limit)
      .select('username reputationScore goalsCompleted goalsFailed');
  }

  async getRandomReviewers(excludeUserId: string, limit: number = 5): Promise<UserDocument[]> {
    return this.userModel.aggregate([
      { $match: { _id: { $ne: excludeUserId }, isActive: true } },
      { $sample: { size: limit } }
    ]);
  }
}
