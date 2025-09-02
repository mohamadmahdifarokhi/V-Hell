import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Param, 
  UseGuards, 
  Request, 
  Query 
} from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto, SubmitReviewDto } from './dto/create-review.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ReviewStatus } from '../database/schemas';

@Controller('reviews')
@UseGuards(JwtAuthGuard)
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post('assign')
  async assignRandomReviewers(@Body() createReviewDto: CreateReviewDto) {
    return this.reviewsService.assignRandomReviewers(createReviewDto.goalId);
  }

  @Get('my-reviews')
  async getMyReviews(@Request() req, @Query('status') status?: ReviewStatus) {
    return this.reviewsService.getMyReviews(req.user._id, status);
  }

  @Get('for-my-goals')
  async getReviewsForMyGoals(@Request() req) {
    return this.reviewsService.getReviewsForMyGoals(req.user._id);
  }

  @Post(':id/submit')
  async submitReview(
    @Param('id') id: string,
    @Body() submitReviewDto: SubmitReviewDto,
    @Request() req
  ) {
    return this.reviewsService.submitReview(id, req.user._id, submitReviewDto);
  }
}
