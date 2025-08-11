import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Umbrella {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  row: number;

  @Column()
  col: number;

  @Column({ default: 'free' })
  status: string;

  @Column({ nullable: true })
  bookedBy: string;

  @Column({ nullable: true })
  date: string;
}
