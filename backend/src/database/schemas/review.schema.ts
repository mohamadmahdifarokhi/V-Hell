import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { User } from './user.schema';
import { Goal } from './goal.schema';

export type ReviewDocument = Review & Document;

export enum ReviewStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  EXPIRED = 'expired',
}

export enum ReviewDecision {
  APPROVED = 'approved',
  REJECTED = 'rejected',
  INSUFFICIENT_EVIDENCE = 'insufficient_evidence',
}

@Schema({ timestamps: true })
export class Review {
  @Prop({ type: Types.ObjectId, ref: 'Goal', required: true })
  goalId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  reviewerId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  goalOwnerId: Types.ObjectId;

  @Prop({ required: true, enum: ReviewStatus, default: ReviewStatus.PENDING })
  status: ReviewStatus;

  @Prop()
  decision?: ReviewDecision;

  @Prop()
  reviewerNotes?: string;

  @Prop()
  evidenceProvided?: string; // Evidence provided by goal owner

  @Prop()
  reviewerEvidence?: string; // Evidence collected by reviewer

  @Prop({ required: true })
  dueDate: Date; // When the review should be completed

  @Prop()
  completedAt?: Date;

  @Prop({ default: false })
  isExpired: boolean;

  @Prop()
  expiredAt?: Date;

  @Prop({ default: 0 })
  reminderCount: number; // Number of reminders sent

  @Prop()
  lastReminderSent?: Date;

  @Prop({ default: false })
  isDisputed: boolean; // If the review result is disputed

  @Prop()
  disputeReason?: string;
}

export const ReviewSchema = SchemaFactory.createForClass(Review);
