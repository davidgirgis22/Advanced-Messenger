import { WebSocketGateway, WebSocketServer, SubscribeMessage, MessageBody, ConnectedSocket, OnGatewayInit } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatsService } from './chats.service';

@WebSocketGateway({ path: process.env.WS_PATH || '/ws', cors: { origin: '*' } })
export class ChatsGateway implements OnGatewayInit {
  constructor(private readonly chats: ChatsService) {}
  @WebSocketServer() server!: Server;

  afterInit() {
    console.log('WebSocket gateway initialized at', process.env.WS_PATH || '/ws');
  }

  @SubscribeMessage('send_message')
  async handleSend(@MessageBody() payload: any, @ConnectedSocket() client: Socket) {
    const saved = await this.chats.sendMessage({
      conversationId: payload?.conversationId,
      senderHandle: payload?.senderHandle || 'anonymous',
      ciphertext: JSON.stringify({ text: payload?.text ?? '' }),
    });
    const out = { id: saved.id, conversationId: payload?.conversationId, text: JSON.parse(saved.ciphertext).text, sentAt: saved.sentAt };
    if (payload?.conversationId) {
      this.server.to(payload.conversationId).emit('new_message', out);
    } else {
      this.server.emit('new_message', out);
    }
  }

  @SubscribeMessage('join_conversation')
  joinRoom(@MessageBody() data: { conversationId: string }, @ConnectedSocket() client: Socket) {
    client.join(data.conversationId);
    client.emit('joined', data);
  }

  @SubscribeMessage('typing')
  typing(@MessageBody() data: any) {
    if (data?.conversationId) {
      this.server.to(data.conversationId).emit('typing', data);
    }
  }
}