import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Device } from './device.entity';
import { Participant } from './participant.entity';
import { Message } from './message.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ unique: true }) handle!: string;
  @Column({ nullable: true }) email?: string;
  @Column({ nullable: true }) phone?: string;
  @Column({ default: '' }) displayName!: string;
  @Column({ default: '' }) avatarUrl!: string;
  @OneToMany(() => Device, d => d.user) devices?: Device[];
  @OneToMany(() => Participant, p => p.user) memberships?: Participant[];
  @OneToMany(() => Message, m => m.sender) messages?: Message[];
}
