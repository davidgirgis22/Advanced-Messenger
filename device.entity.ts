import { Entity, PrimaryGeneratedColumn, ManyToOne, Column, CreateDateColumn } from 'typeorm';
import { User } from './user.entity';
@Entity('devices')
export class Device {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @ManyToOne(() => User, u => u.devices, { onDelete: 'CASCADE' }) user!: User;
  @Column() fingerprint!: string;
  @Column({ nullable: true }) pushToken?: string;
  @CreateDateColumn() lastSeen!: Date;
}
