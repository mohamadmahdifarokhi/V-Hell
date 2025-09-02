import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
}

export enum AccountabilityType {
  REPUTATION = 'reputation',
  CHARITY = 'charity',
}

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, unique: true })
  telegramId: string;

  @Prop({ required: true })
  username: string;

  @Prop()
  firstName?: string;

  @Prop()
  lastName?: string;

  @Prop({ default: UserRole.USER })
  role: UserRole;

  @Prop({ default: 0 })
  reputationScore: number;

  @Prop({ default: 0 })
  totalCharityPledged: number;

  @Prop({ default: 0 })
  totalCharityPaid: number;

  @Prop({ default: 0 })
  goalsCompleted: number;

  @Prop({ default: 0 })
  goalsFailed: number;

  @Prop({ default: 0 })
  reviewsCompleted: number;

  @Prop({ default: true })
  isActive: boolean;

  @Prop()
  lastActiveAt?: Date;

  @Prop({ type: [String], default: [] })
  preferredAccountabilityTypes: AccountabilityType[];
}

export const UserSchema = SchemaFactory.createForClass(User);
