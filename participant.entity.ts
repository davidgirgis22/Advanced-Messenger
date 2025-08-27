import { Entity, PrimaryGeneratedColumn, ManyToOne, Column } from 'typeorm';
import { Conversation } from './conversation.entity';
import { User } from './user.entity';
@Entity('participants')
export class Participant {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @ManyToOne(() => Conversation, c => c.participants, { onDelete: 'CASCADE' }) conversation!: Conversation;
  @ManyToOne(() => User, u => u.memberships, { onDelete: 'CASCADE' }) user!: User;
  @Column({ default: 'member' }) role!: 'owner' | 'admin' | 'member';
  @Column({ default: true }) active!: boolean;
}
