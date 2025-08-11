import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Umbrella } from './umbrella.entity';

@Entity()
export class Zone {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column('float', { default: 1.0 })
  priceFactor: number;

  @Column({ default: '#4caf50' })
  color: string;

  @OneToMany(() => Umbrella, (u) => u.zone)
  umbrellas: Umbrella[];
}
