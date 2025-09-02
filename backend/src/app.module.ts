import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ScheduleModule } from '@nestjs/schedule';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { GoalsModule } from './goals/goals.module';
import { ReviewsModule } from './reviews/reviews.module';
import { FakeDataModule } from './fake-data/fake-data.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/vhell'),
    ScheduleModule.forRoot(),
    AuthModule,
    UsersModule,
    GoalsModule,
    ReviewsModule,
    FakeDataModule,
  ],
})
export class AppModule {}
