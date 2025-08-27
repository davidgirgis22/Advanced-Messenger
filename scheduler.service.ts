import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ScheduledMessage } from '../../entities/scheduled.entity';
@Injectable()
export class SchedulerService {
  constructor(@InjectRepository(ScheduledMessage) private repo: Repository<ScheduledMessage>) {}
  async schedule(payload: { ciphertext: string; deliverAt: string; conversationId: string }) {
    const sm = this.repo.create({ ciphertext: payload.ciphertext, deliverAt: new Date(payload.deliverAt) } as any);
    return this.repo.save(sm);
  }
}