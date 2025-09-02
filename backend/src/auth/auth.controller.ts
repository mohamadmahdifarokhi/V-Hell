import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
import { AuthService, TelegramAuthData } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('telegram')
  async telegramAuth(@Body() authData: TelegramAuthData) {
    const user = await this.authService.validateTelegramAuth(authData);
    const token = await this.authService.generateJwtToken(user);
    
    return {
      access_token: token,
      user: {
        id: user._id,
        telegramId: user.telegramId,
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName,
        reputationScore: user.reputationScore,
        goalsCompleted: user.goalsCompleted,
        goalsFailed: user.goalsFailed,
      },
    };
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  async getProfile(@Request() req) {
    return {
      id: req.user._id,
      telegramId: req.user.telegramId,
      username: req.user.username,
      firstName: req.user.firstName,
      lastName: req.user.lastName,
      reputationScore: req.user.reputationScore,
      totalCharityPledged: req.user.totalCharityPledged,
      totalCharityPaid: req.user.totalCharityPaid,
      goalsCompleted: req.user.goalsCompleted,
      goalsFailed: req.user.goalsFailed,
      reviewsCompleted: req.user.reviewsCompleted,
      preferredAccountabilityTypes: req.user.preferredAccountabilityTypes,
    };
  }

  @Post('refresh')
  @UseGuards(JwtAuthGuard)
  async refreshToken(@Request() req) {
    const token = await this.authService.generateJwtToken(req.user);
    return { access_token: token };
  }
}
