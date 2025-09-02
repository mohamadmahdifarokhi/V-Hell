import { IsString, IsEnum, IsDateString, IsOptional, IsNumber, IsBoolean, IsArray, ValidateNested, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';
import { GoalType, AccountabilityType } from '../../database/schemas';

export class CreateMilestoneDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsDateString()
  dueDate: string;
}

export class CreateGoalDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsEnum(GoalType)
  type: GoalType;

  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateMilestoneDto)
  milestones: CreateMilestoneDto[];

  @IsEnum(AccountabilityType)
  accountabilityType: AccountabilityType;

  @IsOptional()
  @IsNumber()
  @Min(0)
  charityAmount?: number;

  @IsOptional()
  @IsString()
  charityOrganization?: string;

  @IsOptional()
  @IsBoolean()
  isPublic?: boolean;
}
