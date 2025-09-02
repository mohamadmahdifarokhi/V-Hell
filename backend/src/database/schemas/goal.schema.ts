import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { User } from './user.schema';
import { AccountabilityType } from './user.schema';

export type GoalDocument = Goal & Document;

export enum GoalStatus {
  ACTIVE = 'active',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
}

export enum GoalType {
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  CUSTOM = 'custom',
}

@Schema({ timestamps: true })
export class Milestone {
  @Prop({ required: true })
  title: string;

  @Prop()
  description?: string;

  @Prop({ required: true })
  dueDate: Date;

  @Prop({ default: false })
  isCompleted: boolean;

  @Prop()
  completedAt?: Date;

  @Prop()
  evidence?: string; // URL or description of evidence
}

@Schema({ timestamps: true })
export class Goal {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true })
  title: string;

  @Prop()
  description?: string;

  @Prop({ required: true, enum: GoalType })
  type: GoalType;

  @Prop({ required: true })
  startDate: Date;

  @Prop({ required: true })
  endDate: Date;

  @Prop({ required: true, enum: GoalStatus, default: GoalStatus.ACTIVE })
  status: GoalStatus;

  @Prop({ type: [Milestone], default: [] })
  milestones: Milestone[];

  @Prop({ required: true, enum: AccountabilityType })
  accountabilityType: AccountabilityType;

  @Prop()
  charityAmount?: number; // Required if accountabilityType is CHARITY

  @Prop()
  charityOrganization?: string; // Where the money goes if failed

  @Prop({ default: false })
  isPublic: boolean; // Whether others can see this goal

  @Prop()
  completedAt?: Date;

  @Prop()
  failedAt?: Date;

  @Prop()
  evidence?: string; // Final evidence of completion

  @Prop({ default: 0 })
  reviewCount: number; // Number of reviews this goal has received

  @Prop({ default: 0 })
  positiveReviews: number; // Number of positive reviews

  @Prop({ default: 0 })
  negativeReviews: number; // Number of negative reviews
}

export const MilestoneSchema = SchemaFactory.createForClass(Milestone);
export const GoalSchema = SchemaFactory.createForClass(Goal);
