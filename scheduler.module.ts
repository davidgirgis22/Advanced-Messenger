import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduledMessage } from '../../entities/scheduled.entity';
import { SchedulerService } from './scheduler.service';
import { SchedulerController } from './scheduler.controller';
@Module({ imports: [TypeOrmModule.forFeature([ScheduledMessage])], controllers: [SchedulerController], providers: [SchedulerService] })
export class SchedulerModule {}