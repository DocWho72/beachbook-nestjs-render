import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export type DayType = 'weekday' | 'weekend' | 'holiday';

@Entity()
export class Rate {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('integer', { default: 2000 })
  baseCents: number;

  @Column({ default: 'weekday' })
  dayType: DayType;
}
