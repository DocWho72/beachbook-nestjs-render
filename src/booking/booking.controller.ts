import { Body, Controller, Get, Post, Query, Res } from '@nestjs/common';
import { BookingService } from './booking.service';
import { BookDto, CheckoutDto, HoldDto } from './dto';
import { Response } from 'express';
import Stripe from 'stripe';

@Controller()
export class BookingController {
  constructor(private readonly service: BookingService) {}

  @Get('availability')
  availability(@Query('date') date: string) {
    if (!date) date = new Date().toISOString().slice(0,10);
    return this.service.availability(date);
  }

  @Post('hold')
  hold(@Body() dto: HoldDto) {
    const minutes = dto.minutes ?? 10;
    return this.service.hold(dto.date, dto.umbrellaId, minutes);
  }

  @Post('checkout')
  async checkout(@Body() dto: CheckoutDto, @Res() res: Response) {
    if (dto.provider !== 'stripe') return res.status(400).json({ error: 'Only stripe in demo' });
    const hold = await this.service.getHold(dto.holdId);
    if (!hold) return res.status(404).json({ error: 'Hold not found' });
    const stripeKey = process.env.STRIPE_SECRET_KEY || '';
    if (!stripeKey) return res.status(400).json({ error: 'Stripe not configured' });
    const stripe = new Stripe(stripeKey, { apiVersion: '2024-06-20' });
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{
        price_data: {
          currency: 'eur',
          unit_amount: hold.totalCents,
          product_data: { name: `Ombrellone ${hold.umbrella.code} • ${hold.date}` }
        },
        quantity: 1
      }],
      metadata: { holdId: String(hold.id) },
      success_url: (process.env.SITE_URL || 'https://beachbook-nestjs.onrender.com') + '/success.html',
      cancel_url: (process.env.SITE_URL || 'https://beachbook-nestjs.onrender.com') + '/cancel.html',
    });
    return res.json({ url: session.url });
  }

  @Post('book')
  async book(@Body() dto: BookDto) {
    return this.service.confirmHold(dto.holdId, dto.customerName, dto.customerEmail, 'manual', 'DEMO');
  }
}
