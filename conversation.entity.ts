import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Participant } from './participant.entity';
import { Message } from './message.entity';
export type ConversationType = 'direct' | 'group';
@Entity('conversations')
export class Conversation {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ type: 'varchar', default: 'direct' }) type!: ConversationType;
  @Column({ default: '' }) title!: string;
  @CreateDateColumn() createdAt!: Date;
  @OneToMany(() => Participant, p => p.conversation) participants?: Participant[];
  @OneToMany(() => Message, m => m.conversation) messages?: Message[];
}
