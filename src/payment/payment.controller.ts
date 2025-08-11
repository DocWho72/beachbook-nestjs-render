import { Controller, Post, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import Stripe from 'stripe';
import { BookingService } from '../booking/booking.service';

@Controller('webhook')
export class PaymentController {
  constructor(private booking: BookingService) {}

  @Post('stripe')
  async stripe(@Req() req: Request, @Res() res: Response) {
    const sig = req.headers['stripe-signature'];
    const secret = process.env.STRIPE_WEBHOOK_SECRET || '';
    const key = process.env.STRIPE_SECRET_KEY || '';
    if (!sig || !secret || !key) return res.status(400).send('Stripe not configured');
    const stripe = new Stripe(key, { apiVersion: '2024-06-20' });
    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent((req as any).body, sig as string, secret);
    } catch (err: any) {
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      const holdId = Number(session.metadata?.holdId || 0);
      if (holdId) {
        await this.booking.confirmHold(
          holdId,
          session.customer_details?.name || 'Cliente',
          session.customer_details?.email || '',
          'stripe',
          session.id
        );
      }
    }
    res.json({ received: true });
  }
}
