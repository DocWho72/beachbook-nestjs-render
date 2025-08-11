import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan } from 'typeorm';
import { Booking } from '../entities/booking.entity';
import { Umbrella } from '../entities/umbrella.entity';
import { PricingService } from '../pricing/pricing.service';

@Injectable()
export class BookingService {
  constructor(
    @InjectRepository(Booking) private bookings: Repository<Booking>,
    @InjectRepository(Umbrella) private umbrellas: Repository<Umbrella>,
    private pricing: PricingService
  ) {}

  async availability(date: string) {
    await this.bookings.delete({ status: 'HOLD', holdUntil: LessThan(new Date()) });
    const umbrellas = await this.umbrellas.find({ relations: ['zone'] });
    const bookings = await this.bookings.find({ where: { date } });

    const map = new Map<number, 'free' | 'held' | 'booked'>();
    bookings.forEach(b => {
      if (b.status === 'CONFIRMED') map.set(b.umbrella.id, 'booked');
      else if (b.status === 'HOLD') map.set(b.umbrella.id, 'held');
    });

    return umbrellas.map(u => ({
      id: u.id,
      code: u.code,
      x: u.x, y: u.y,
      row: u.row, col: u.col,
      type: u.type,
      zone: u.zone?.name,
      zoneId: u.zone?.id,
      status: map.get(u.id) || 'free'
    }));
  }

  async hold(date: string, umbrellaId: number, minutes = 10) {
    const u = await this.umbrellas.findOne({ where: { id: umbrellaId }, relations: ['zone'] });
    if (!u) throw new NotFoundException('Umbrella not found');

    const now = new Date();
    const existing = await this.bookings.findOne({
      where: [
        { date, umbrella: { id: umbrellaId }, status: 'CONFIRMED' },
        { date, umbrella: { id: umbrellaId }, status: 'HOLD', holdUntil: LessThan(new Date(now.getTime() + minutes*60000)) }
      ]
    });
    if (existing) throw new BadRequestException('Umbrella not available');

    const price = await this.pricing.getPriceCents(date, u.zone?.id);
    const hold = this.bookings.create({
      date,
      umbrella: u,
      status: 'HOLD',
      holdUntil: new Date(now.getTime() + minutes*60000),
      channel: 'web',
      totalCents: price
    });
    return this.bookings.save(hold);
  }

  async confirmHold(holdId: number, name: string, email: string, provider: string, payRef: string) {
    const hold = await this.bookings.findOne({ where: { id: holdId } });
    if (!hold || hold.status !== 'HOLD') throw new NotFoundException('Hold not found');
    if (hold.holdUntil && hold.holdUntil < new Date()) throw new BadRequestException('Hold expired');
    hold.status = 'CONFIRMED';
    hold.customerName = name;
    hold.customerEmail = email;
    hold.paymentProvider = provider;
    hold.paymentRef = payRef;
    return this.bookings.save(hold);
  }

  async getHold(holdId: number) {
    return this.bookings.findOne({ where: { id: holdId } });
  }
}
