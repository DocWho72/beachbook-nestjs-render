import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, Index } from 'typeorm';
import { Umbrella } from './umbrella.entity';

export type BookingStatus = 'HOLD' | 'CONFIRMED' | 'CANCELLED';

@Entity()
@Index(['date', 'umbrella'], { unique: false })
export class Booking {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  date: string;

  @ManyToOne(() => Umbrella, (u) => u.bookings, { eager: true })
  umbrella: Umbrella;

  @Column({ default: 'HOLD' })
  status: BookingStatus;

  @Column({ type: 'timestamp', nullable: true })
  holdUntil: Date | null;

  @Column({ nullable: true })
  customerName: string;

  @Column({ nullable: true })
  customerEmail: string;

  @Column({ nullable: true })
  channel: string;

  @Column({ type: 'integer', default: 0 })
  totalCents: number;

  @Column({ nullable: true })
  paymentProvider: string;

  @Column({ nullable: true })
  paymentRef: string;
}
