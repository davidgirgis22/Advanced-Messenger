import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity';

@Injectable()
export class AuthService {
  constructor(@InjectRepository(User) private users: Repository<User>) {}

  async upsertUser(handle: string, displayName = '') {
    let u = await this.users.findOne({ where: { handle } });
    if (!u) {
      u = this.users.create({ handle, displayName });
      await this.users.save(u);
    }
    return u;
  }
}