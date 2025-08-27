import { Controller, Post, Body, Get, Param, Query } from '@nestjs/common';
import { ChatsService } from './chats.service';

@Controller()
export class ChatsController {
  constructor(private readonly chats: ChatsService) {}

  @Post('conversations')
  createConversation(@Body() body: { type: 'direct'|'group'; title?: string; memberHandles: string[] }) {
    return this.chats.createConversation(body);
  }

  @Get('conversations/:id/messages')
  list(@Param('id') id: string, @Query('limit') limit?: string) {
    return this.chats.listMessages(id, limit ? parseInt(limit,10) : 50);
  }

  @Post('messages')
  async send(@Body() body: { conversationId: string; senderHandle: string; ciphertext: string; ttlSeconds?: number }) {
    const m = await this.chats.sendMessage(body);
    return m;
  }
}