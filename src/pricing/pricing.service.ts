import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rate, DayType } from '../entities/rate.entity';
import { Zone } from '../entities/zone.entity';

@Injectable()
export class PricingService {
  constructor(
    @InjectRepository(Zone) private zones: Repository<Zone>,
    @InjectRepository(Rate) private rates: Repository<Rate>
  ) {}

  dayTypeFor(dateStr: string): DayType {
    const d = new Date(dateStr + 'T00:00:00');
    const w = d.getUTCDay();
    if (w === 0 || w === 6) return 'weekend';
    return 'weekday';
  }

  async getPriceCents(dateStr: string, zoneId?: number) {
    const dayType = this.dayTypeFor(dateStr);
    const rate = await this.rates.findOne({ where: { dayType } }) || { baseCents: 2000 } as Rate;
    let factor = 1.0;
    if (zoneId) {
      const z = await this.zones.findOne({ where: { id: zoneId } });
      if (z) factor = z.priceFactor;
    }
    return Math.round(rate.baseCents * factor);
  }

  listZones() { return this.zones.find(); }
}
