export interface User {
  id: string;
  telegramId: string;
  username: string;
  firstName?: string;
  lastName?: string;
  reputationScore: number;
  totalCharityPledged: number;
  totalCharityPaid: number;
  goalsCompleted: number;
  goalsFailed: number;
  reviewsCompleted: number;
  preferredAccountabilityTypes: AccountabilityType[];
}

export interface Goal {
  id: string;
  userId: string;
  title: string;
  description?: string;
  type: GoalType;
  startDate: string;
  endDate: string;
  status: GoalStatus;
  milestones: Milestone[];
  accountabilityType: AccountabilityType;
  charityAmount?: number;
  charityOrganization?: string;
  isPublic: boolean;
  completedAt?: string;
  failedAt?: string;
  evidence?: string;
  reviewCount: number;
  positiveReviews: number;
  negativeReviews: number;
  user?: User;
}

export interface Milestone {
  title: string;
  description?: string;
  dueDate: string;
  isCompleted: boolean;
  completedAt?: string;
  evidence?: string;
}

export interface Review {
  id: string;
  goalId: string;
  reviewerId: string;
  goalOwnerId: string;
  status: ReviewStatus;
  decision?: ReviewDecision;
  reviewerNotes?: string;
  evidenceProvided?: string;
  reviewerEvidence?: string;
  dueDate: string;
  completedAt?: string;
  isExpired: boolean;
  expiredAt?: string;
  reminderCount: number;
  lastReminderSent?: string;
  isDisputed: boolean;
  disputeReason?: string;
  goal?: Goal;
  reviewer?: User;
  goalOwner?: User;
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  status: NotificationStatus;
  telegramMessageId?: string;
  sentAt?: string;
  deliveredAt?: string;
  failedAt?: string;
  errorMessage?: string;
  isRead: boolean;
  readAt?: string;
  metadata?: Record<string, any>;
}

export enum GoalType {
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  CUSTOM = 'custom',
}

export enum GoalStatus {
  ACTIVE = 'active',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
}

export enum AccountabilityType {
  REPUTATION = 'reputation',
  CHARITY = 'charity',
}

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

export enum NotificationType {
  REVIEW_ASSIGNED = 'review_assigned',
  REVIEW_REMINDER = 'review_reminder',
  GOAL_COMPLETED = 'goal_completed',
  GOAL_FAILED = 'goal_failed',
  REPUTATION_CHANGE = 'reputation_change',
  CHARITY_PAYMENT = 'charity_payment',
  SYSTEM_ANNOUNCEMENT = 'system_announcement',
}

export enum NotificationStatus {
  PENDING = 'pending',
  SENT = 'sent',
  DELIVERED = 'delivered',
  FAILED = 'failed',
}

export interface CreateGoalData {
  title: string;
  description?: string;
  type: GoalType;
  startDate: string;
  endDate: string;
  milestones: CreateMilestoneData[];
  accountabilityType: AccountabilityType;
  charityAmount?: number;
  charityOrganization?: string;
  isPublic?: boolean;
}

export interface CreateMilestoneData {
  title: string;
  description?: string;
  dueDate: string;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}
