import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Conversation } from './conversation.entity';
import { User } from './user.entity';
@Entity('scheduled_messages')
export class ScheduledMessage {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @ManyToOne(() => Conversation, { onDelete: 'CASCADE' }) conversation!: Conversation;
  @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true }) sender!: User | null;
  @Column({ type: 'text' }) ciphertext!: string;
  @Column({ type: 'timestamptz' }) deliverAt!: Date;
  @Column({ default: 'pending' }) status!: 'pending' | 'sent' | 'cancelled';
  @CreateDateColumn() createdAt!: Date;
}
