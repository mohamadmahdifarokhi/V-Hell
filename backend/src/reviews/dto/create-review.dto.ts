import { IsString, IsEnum, IsOptional } from 'class-validator';
import { ReviewDecision } from '../../database/schemas';

export class CreateReviewDto {
  @IsString()
  goalId: string;

  @IsString()
  evidenceProvided?: string;
}

export class SubmitReviewDto {
  @IsEnum(ReviewDecision)
  decision: ReviewDecision;

  @IsOptional()
  @IsString()
  reviewerNotes?: string;

  @IsOptional()
  @IsString()
  reviewerEvidence?: string;
}
