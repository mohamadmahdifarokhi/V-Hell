import { Module } from '@nestjs/common';
import { FakeDataService } from './fake-data.service';
import { FakeDataController } from './fake-data.controller';

@Module({
  providers: [FakeDataService],
  controllers: [FakeDataController],
  exports: [FakeDataService],
})
export class FakeDataModule {}

