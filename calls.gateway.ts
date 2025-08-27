import { WebSocketGateway, WebSocketServer, SubscribeMessage, MessageBody } from '@nestjs/websockets';
import { Server } from 'socket.io';
@WebSocketGateway({ path: process.env.WS_PATH || '/ws', cors: { origin: '*' } })
export class CallsGateway {
  @WebSocketServer() server!: Server;
  @SubscribeMessage('call_signal')
  signal(@MessageBody() payload: any) {
    if (payload?.conversationId) {
      this.server.to(payload.conversationId).emit('call_signal', payload);
    }
  }
}