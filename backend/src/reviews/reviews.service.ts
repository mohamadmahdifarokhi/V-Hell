import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Cron, CronExpression } from '@nestjs/schedule';
import { Review, ReviewDocument, ReviewStatus, ReviewDecision, Notification, NotificationDocument, NotificationType, Goal, GoalDocument } from '../database/schemas';
import { UsersService } from '../users/users.service';
import { GoalsService } from '../goals/goals.service';
import { CreateReviewDto, SubmitReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectModel(Review.name) private reviewModel: Model<ReviewDocument>,
    @InjectModel(Notification.name) private notificationModel: Model<NotificationDocument>,
    @InjectModel(Goal.name) private goalModel: Model<GoalDocument>,
    private usersService: UsersService,
    private goalsService: GoalsService,
  ) {}

  async assignRandomReviewers(goalId: string): Promise<ReviewDocument[]> {
    const goal = await this.goalsService.findOne(goalId);
    
    if (goal.reviewCount > 0) {
      throw new BadRequestException('Reviewers already assigned for this goal');
    }

    // Get random reviewers (excluding goal owner)
    const reviewers = await this.usersService.getRandomReviewers(goal.userId.toString(), 3);
    
    if (reviewers.length === 0) {
      throw new BadRequestException('No available reviewers found');
    }

    const reviews = [];
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 3); // 3 days to complete review

    for (const reviewer of reviewers) {
      const review = new this.reviewModel({
        goalId: new Types.ObjectId(goalId),
        reviewerId: reviewer._id,
        goalOwnerId: goal.userId,
        dueDate,
      });

      const savedReview = await review.save();
      reviews.push(savedReview);

      // Create notification for reviewer
      await this.createNotification(
        reviewer._id.toString(),
        NotificationType.REVIEW_ASSIGNED,
        'تکلیف بررسی جدید',
        `شما برای بررسی هدف "${goal.title}" انتخاب شده‌اید. لطفاً تا ${dueDate.toLocaleDateString('fa-IR')} بررسی خود را تکمیل کنید.`,
        { goalId, reviewId: savedReview._id }
      );
    }

    // Update goal review count
    await this.goalModel.findByIdAndUpdate(goalId, { reviewCount: reviews.length });

    return reviews;
  }

  async getMyReviews(userId: string, status?: ReviewStatus): Promise<ReviewDocument[]> {
    const filter: any = { reviewerId: new Types.ObjectId(userId) };
    if (status) {
      filter.status = status;
    }

    return this.reviewModel
      .find(filter)
      .populate('goalId', 'title description endDate evidence')
      .populate('goalOwnerId', 'username firstName lastName')
      .sort({ createdAt: -1 });
  }

  async getReviewsForMyGoals(userId: string): Promise<ReviewDocument[]> {
    return this.reviewModel
      .find({ goalOwnerId: new Types.ObjectId(userId) })
      .populate('reviewerId', 'username firstName lastName reputationScore')
      .populate('goalId', 'title description')
      .sort({ createdAt: -1 });
  }

  async submitReview(reviewId: string, userId: string, submitReviewDto: SubmitReviewDto): Promise<ReviewDocument> {
    const review = await this.reviewModel.findById(reviewId);
    
    if (!review) {
      throw new NotFoundException('Review not found');
    }

    if (review.reviewerId.toString() !== userId) {
      throw new BadRequestException('You can only submit your own reviews');
    }

    if (review.status !== ReviewStatus.PENDING && review.status !== ReviewStatus.IN_PROGRESS) {
      throw new BadRequestException('Review is not in a valid state for submission');
    }

    const updatedReview = await this.reviewModel.findByIdAndUpdate(
      reviewId,
      {
        status: ReviewStatus.COMPLETED,
        decision: submitReviewDto.decision,
        reviewerNotes: submitReviewDto.reviewerNotes,
        reviewerEvidence: submitReviewDto.reviewerEvidence,
        completedAt: new Date(),
      },
      { new: true }
    );

    // Update reviewer stats
    await this.usersService.updateReviewStats(userId, 1);

    // Check if all reviews are completed and process the goal
    await this.processGoalReviews(review.goalId.toString());

    return updatedReview;
  }

  private async processGoalReviews(goalId: string): Promise<void> {
    const reviews = await this.reviewModel.find({ goalId: new Types.ObjectId(goalId) });
    const completedReviews = reviews.filter(r => r.status === ReviewStatus.COMPLETED);
    
    if (completedReviews.length < reviews.length) {
      return; // Not all reviews completed yet
    }

    const positiveReviews = completedReviews.filter(r => r.decision === ReviewDecision.APPROVED).length;
    const negativeReviews = completedReviews.filter(r => r.decision === ReviewDecision.REJECTED).length;
    
    const goal = await this.goalsService.findOne(goalId);
    const isApproved = positiveReviews > negativeReviews;

    if (isApproved) {
      // Goal approved - update user reputation
      await this.usersService.updateReputation(goal.userId.toString(), 10);
      await this.goalsService.completeGoal(goalId, goal.userId.toString(), goal.evidence);
    } else {
      // Goal rejected - handle consequences
      await this.usersService.updateReputation(goal.userId.toString(), -5);
      await this.goalsService.failGoal(goalId, goal.userId.toString());
    }

    // Update goal with review results
    await this.goalModel.findByIdAndUpdate(goalId, {
      positiveReviews,
      negativeReviews,
    });

    // Notify goal owner
    const notificationType = isApproved ? NotificationType.GOAL_COMPLETED : NotificationType.GOAL_FAILED;
    const title = isApproved ? 'هدف شما تأیید شد!' : 'هدف شما رد شد';
    const message = isApproved 
      ? `تبریک! هدف "${goal.title}" شما با موفقیت تأیید شد و امتیاز شما افزایش یافت.`
      : `متأسفانه هدف "${goal.title}" شما رد شد. لطفاً برای اهداف آینده تلاش بیشتری کنید.`;

    await this.createNotification(
      goal.userId.toString(),
      notificationType,
      title,
      message,
      { goalId, isApproved }
    );
  }

  private async createNotification(
    userId: string,
    type: NotificationType,
    title: string,
    message: string,
    metadata?: any
  ): Promise<NotificationDocument> {
    const notification = new this.notificationModel({
      userId: new Types.ObjectId(userId),
      type,
      title,
      message,
      metadata,
    });

    return notification.save();
  }

  @Cron(CronExpression.EVERY_HOUR)
  async handleExpiredReviews(): Promise<void> {
    const now = new Date();
    const expiredReviews = await this.reviewModel.find({
      status: ReviewStatus.PENDING,
      dueDate: { $lt: now },
    });

    for (const review of expiredReviews) {
      // Mark as expired
      await this.reviewModel.findByIdAndUpdate(review._id, {
        status: ReviewStatus.EXPIRED,
        isExpired: true,
        expiredAt: now,
      });

      // Assign new reviewer
      try {
        const newReviewers = await this.usersService.getRandomReviewers(
          review.goalOwnerId.toString(),
          1
        );
        
        if (newReviewers.length > 0) {
          const newReview = new this.reviewModel({
            goalId: review.goalId,
            reviewerId: newReviewers[0]._id,
            goalOwnerId: review.goalOwnerId,
            dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
          });

          await newReview.save();

          // Notify new reviewer
          const goal = await this.goalsService.findOne(review.goalId.toString());
          await this.createNotification(
            newReviewers[0]._id.toString(),
            NotificationType.REVIEW_ASSIGNED,
            'تکلیف بررسی جدید',
            `شما برای بررسی هدف "${goal.title}" انتخاب شده‌اید. لطفاً تا ${newReview.dueDate.toLocaleDateString('fa-IR')} بررسی خود را تکمیل کنید.`,
            { goalId: review.goalId, reviewId: newReview._id }
          );
        }
      } catch (error) {
        console.error('Error assigning new reviewer:', error);
      }
    }
  }

  @Cron(CronExpression.EVERY_DAY_AT_9AM)
  async sendReviewReminders(): Promise<void> {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    const reviewsNeedingReminder = await this.reviewModel.find({
      status: ReviewStatus.PENDING,
      dueDate: { $lte: tomorrow },
      reminderCount: { $lt: 2 }, // Max 2 reminders
    });

    for (const review of reviewsNeedingReminder) {
      const goal = await this.goalsService.findOne(review.goalId.toString());
      
      await this.createNotification(
        review.reviewerId.toString(),
        NotificationType.REVIEW_REMINDER,
        'یادآوری بررسی',
        `یادآوری: بررسی هدف "${goal.title}" تا فردا باید تکمیل شود.`,
        { goalId: review.goalId, reviewId: review._id }
      );

      // Update reminder count
      await this.reviewModel.findByIdAndUpdate(review._id, {
        $inc: { reminderCount: 1 },
        lastReminderSent: new Date(),
      });
    }
  }
}
