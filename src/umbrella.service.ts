import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Umbrella } from './umbrella.entity';

@Injectable()
export class UmbrellaService {
  constructor(
    @InjectRepository(Umbrella)
    private repo: Repository<Umbrella>,
  ) {}

  async findAll(date: string) {
    return this.repo.find({ where: { date } });
  }

  async hold(id: number, bookedBy: string, date: string) {
    const umb = await this.repo.findOne({ where: { id } });
    if (!umb) return null;
    umb.status = 'held';
    umb.bookedBy = bookedBy;
    umb.date = date;
    return this.repo.save(umb);
  }

  async book(id: number) {
    const umb = await this.repo.findOne({ where: { id } });
    if (!umb) return null;
    umb.status = 'booked';
    return this.repo.save(umb);
  }
}
