import { Controller, Get, Put, Body, UseGuards, Request, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AccountabilityType } from '../database/schemas';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('leaderboard')
  async getLeaderboard(@Query('limit') limit?: string) {
    const limitNum = limit ? parseInt(limit, 10) : 10;
    return this.usersService.getLeaderboard(limitNum);
  }

  @Put('preferences')
  async updatePreferences(
    @Request() req,
    @Body() body: { accountabilityTypes: AccountabilityType[] }
  ) {
    return this.usersService.updatePreferences(req.user._id, body.accountabilityTypes);
  }

  @Get('stats')
  async getUserStats(@Request() req) {
    const user = await this.usersService.findById(req.user._id);
    return {
      reputationScore: user.reputationScore,
      totalCharityPledged: user.totalCharityPledged,
      totalCharityPaid: user.totalCharityPaid,
      goalsCompleted: user.goalsCompleted,
      goalsFailed: user.goalsFailed,
      reviewsCompleted: user.reviewsCompleted,
      successRate: user.goalsCompleted + user.goalsFailed > 0 
        ? (user.goalsCompleted / (user.goalsCompleted + user.goalsFailed)) * 100 
        : 0,
    };
  }
}
