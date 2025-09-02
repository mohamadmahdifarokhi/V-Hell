import { Controller, Get } from '@nestjs/common';
import { FakeDataService } from './fake-data.service';

@Controller('fake-data')
export class FakeDataController {
  constructor(private readonly fakeDataService: FakeDataService) {}

  @Get('health')
  getHealth() {
    return { status: 'ok', message: 'Fake data service is running' };
  }

  @Get('todays-results')
  getTodaysResults() {
    return this.fakeDataService.getTodaysResults();
  }

  @Get('leaderboard')
  getLeaderboard() {
    return this.fakeDataService.getLeaderboard();
  }

  @Get('recent-activity')
  getRecentActivity() {
    return this.fakeDataService.getRecentActivity();
  }

  @Get('users')
  getAllUsers() {
    return this.fakeDataService.getAllUsers();
  }

  @Get('goals')
  getAllGoals() {
    return this.fakeDataService.getAllGoals();
  }
}

