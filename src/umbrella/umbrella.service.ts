import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Umbrella } from '../entities/umbrella.entity';
import { Zone } from '../entities/zone.entity';

@Injectable()
export class UmbrellaService {
  constructor(
    @InjectRepository(Umbrella) private repo: Repository<Umbrella>,
    @InjectRepository(Zone) private zones: Repository<Zone>
  ) {}

  findAll() { return this.repo.find({ relations: ['zone'] }); }

  async createGrid(rows: number, cols: number, startX=120, startY=280, gapX=70, gapY=70) {
    const std = await this.zones.findOne({ where: { name: 'Standard' } });
    const front = await this.zones.findOne({ where: { name: 'Prima fila' } });
    const items: Umbrella[] = [];
    for (let r=1; r<=rows; r++) {
      for (let c=1; c<=cols; c++) {
        const u = this.repo.create({
          code: `U-${r}-${c}`,
          row: r, col: c,
          x: startX + (c-1)*gapX,
          y: startY + (r-1)*gapY,
          rotation: 0,
          type: r===1 ? 'front-row' : 'standard',
          zone: r===1 ? front || std : std
        });
        items.push(u);
      }
    }
    await this.repo.save(items);
    return items;
  }

  async updatePosition(id: number, x: number, y: number) {
    await this.repo.update({ id }, { x, y });
    return this.repo.findOne({ where: { id } });
  }
}
