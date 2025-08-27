import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('login')
  async login(@Body() body: { handle: string; displayName?: string }) {
    const user = await this.auth.upsertUser(body.handle, body.displayName ?? '');
    return { token: user.id, user };
  }
}