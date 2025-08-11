import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Umbrella } from '../entities/umbrella.entity';
import { Zone } from '../entities/zone.entity';
import { Rate } from '../entities/rate.entity';

@Injectable()
export class SeedService {
  constructor(
    @InjectRepository(Umbrella) private umbrellas: Repository<Umbrella>,
    @InjectRepository(Zone) private zones: Repository<Zone>,
    @InjectRepository(Rate) private rates: Repository<Rate>
  ) {}

  async seedIfEmpty() {
    const count = await this.umbrellas.count();
    if (count > 0) return;

    const zFront = this.zones.create({ name: 'Prima fila', priceFactor: 1.5, color: '#2e7d32' });
    const zStd = this.zones.create({ name: 'Standard', priceFactor: 1.0, color: '#4caf50' });
    await this.zones.save([zFront, zStd]);

    const rWeek = this.rates.create({ dayType: 'weekday', baseCents: 1800 });
    const rWend = this.rates.create({ dayType: 'weekend', baseCents: 2500 });
    await this.rates.save([rWeek, rWend]);

    const rows = 3, cols = 12;
    const startX=120, startY=280, gapX=70, gapY=70;
    const items: Umbrella[] = [];
    for (let r=1; r<=rows; r++) {
      for (let c=1; c<=cols; c++) {
        const u = this.umbrellas.create({
          code: `U-${r}-${c}`,
          row: r, col: c,
          x: startX + (c-1)*gapX,
          y: startY + (r-1)*gapY,
          rotation: 0,
          type: r===1 ? 'front-row' : 'standard',
          zone: r===1 ? zFront : zStd
        });
        items.push(u);
      }
    }
    await this.umbrellas.save(items);
    console.log(`Seeded ${items.length} umbrellas, zones, rates.`);
  }
}
