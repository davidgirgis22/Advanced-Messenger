import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Conversation } from '../../entities/conversation.entity';
import { Message } from '../../entities/message.entity';
import { User } from '../../entities/user.entity';

@Injectable()
export class ChatsService {
  constructor(
    @InjectRepository(Conversation) private convRepo: Repository<Conversation>,
    @InjectRepository(Message) private msgRepo: Repository<Message>,
    @InjectRepository(User) private userRepo: Repository<User>,
  ) {}

  async createConversation(input: { type: 'direct'|'group'; title?: string; memberHandles: string[] }) {
    const conv = this.convRepo.create({ type: input.type, title: input.title ?? '' });
    await this.convRepo.save(conv);
    return conv;
  }

  async listMessages(conversationId: string, limit = 50) {
    return this.msgRepo.find({
      where: { conversation: { id: conversationId } as any },
      order: { sentAt: 'DESC' },
      take: limit,
      relations: ['sender', 'conversation'],
    });
  }

  async sendMessage(input: { conversationId: string; senderHandle: string; ciphertext: string; ttlSeconds?: number }) {
    const conv = await this.convRepo.findOne({ where: { id: input.conversationId } });
    if (!conv) throw new Error('Conversation not found');
    let sender = await this.userRepo.findOne({ where: { handle: input.senderHandle } });
    if (!sender) {
      sender = this.userRepo.create({ handle: input.senderHandle, displayName: input.senderHandle });
      await this.userRepo.save(sender);
    }
    const msg = this.msgRepo.create({
      conversation: conv,
      sender,
      ciphertext: input.ciphertext,
      ttlSeconds: input.ttlSeconds,
      meta: {},
    });
    await this.msgRepo.save(msg);
    return msg;
  }
}