import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Booking } from './booking.entity';
import { Zone } from './zone.entity';

@Entity()
export class Umbrella {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  code: string;

  @Column()
  row: number;

  @Column()
  col: number;

  @Column('integer')
  x: number;

  @Column('integer')
  y: number;

  @Column({ default: 0 })
  rotation: number;

  @Column({ default: 'standard' })
  type: string;

  @ManyToOne(() => Zone, (z) => z.umbrellas, { eager: true, nullable: true })
  zone?: Zone;

  @OneToMany(() => Booking, (b) => b.umbrella)
  bookings: Booking[];
}
