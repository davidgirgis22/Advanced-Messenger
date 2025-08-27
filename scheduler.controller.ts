import { Controller, Post, Body } from '@nestjs/common';
import { SchedulerService } from './scheduler.service';
@Controller('schedule')
export class SchedulerController {
  constructor(private readonly service: SchedulerService) {}
  @Post() create(@Body() body: { ciphertext: string; deliverAt: string; conversationId: string }) {
    return this.service.schedule(body);
  }
}