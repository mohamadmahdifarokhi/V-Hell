import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import { User, UserDocument } from '../database/schemas';

export interface TelegramAuthData {
  id: string;
  first_name?: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  auth_date: number;
  hash: string;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private jwtService: JwtService,
  ) {}

  async validateTelegramAuth(authData: TelegramAuthData): Promise<UserDocument> {
    // In a real implementation, you should verify the hash
    // For now, we'll trust the data (implement proper verification in production)
    
    let user = await this.userModel.findOne({ telegramId: authData.id });
    
    if (!user) {
      // Create new user
      user = new this.userModel({
        telegramId: authData.id,
        username: authData.username || `user_${authData.id}`,
        firstName: authData.first_name,
        lastName: authData.last_name,
      });
      await user.save();
    } else {
      // Update existing user info
      user.firstName = authData.first_name || user.firstName;
      user.lastName = authData.last_name || user.lastName;
      user.username = authData.username || user.username;
      user.lastActiveAt = new Date();
      await user.save();
    }

    return user;
  }

  async generateJwtToken(user: UserDocument): Promise<string> {
    const payload = {
      sub: user._id,
      telegramId: user.telegramId,
      username: user.username,
    };
    
    return this.jwtService.sign(payload);
  }

  async validateUser(payload: any): Promise<UserDocument> {
    const user = await this.userModel.findById(payload.sub);
    if (!user || !user.isActive) {
      throw new UnauthorizedException('User not found or inactive');
    }
    return user;
  }
}
