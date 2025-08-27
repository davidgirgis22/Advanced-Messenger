import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Conversation } from './conversation.entity';
import { User } from './user.entity';
@Entity('messages')
export class Message {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @ManyToOne(() => Conversation, c => c.messages, { onDelete: 'CASCADE' }) conversation!: Conversation;
  @ManyToOne(() => User, u => u.messages, { onDelete: 'SET NULL', nullable: true }) sender!: User | null;
  @Column({ nullable: true }) threadId?: string;
  @Column({ type: 'text' }) ciphertext!: string; // encrypted or JSON payload
  @Column({ type: 'jsonb', default: {} }) meta!: Record<string, any>;
  @Column({ type: 'int', nullable: true }) ttlSeconds?: number;
  @CreateDateColumn() sentAt!: Date;
}
