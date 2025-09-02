import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete, 
  UseGuards, 
  Request, 
  Query 
} from '@nestjs/common';
import { GoalsService } from './goals.service';
import { CreateGoalDto } from './dto/create-goal.dto';
import { UpdateGoalDto } from './dto/update-goal.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { GoalStatus } from '../database/schemas';

@Controller('goals')
@UseGuards(JwtAuthGuard)
export class GoalsController {
  constructor(private readonly goalsService: GoalsService) {}

  @Post()
  async create(@Body() createGoalDto: CreateGoalDto, @Request() req) {
    return this.goalsService.create(createGoalDto, req.user._id);
  }

  @Get()
  async findAll(
    @Query('userId') userId?: string,
    @Query('status') status?: GoalStatus,
    @Query('public') isPublic?: string
  ) {
    if (isPublic === 'true') {
      return this.goalsService.getPublicGoals();
    }
    return this.goalsService.findAll(userId, status);
  }

  @Get('my-goals')
  async findMyGoals(@Request() req) {
    return this.goalsService.findAll(req.user._id);
  }

  @Get('needing-review')
  async getGoalsNeedingReview() {
    return this.goalsService.getGoalsNeedingReview();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.goalsService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string, 
    @Body() updateGoalDto: UpdateGoalDto,
    @Request() req
  ) {
    return this.goalsService.update(id, updateGoalDto, req.user._id);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Request() req) {
    await this.goalsService.remove(id, req.user._id);
    return { message: 'Goal deleted successfully' };
  }

  @Post(':id/complete')
  async completeGoal(
    @Param('id') id: string,
    @Body() body: { evidence?: string },
    @Request() req
  ) {
    return this.goalsService.completeGoal(id, req.user._id, body.evidence);
  }

  @Post(':id/fail')
  async failGoal(@Param('id') id: string, @Request() req) {
    return this.goalsService.failGoal(id, req.user._id);
  }
}
