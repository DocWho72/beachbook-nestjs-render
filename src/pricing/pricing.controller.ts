import { Body, Controller, Get, Post } from '@nestjs/common';
import { PricingService } from './pricing.service';

@Controller('pricing')
export class PricingController {
  constructor(private readonly svc: PricingService) {}

  @Get('zones')
  zones() { return this.svc.listZones(); }

  @Post('quote')
  quote(@Body() body: { date: string, zoneId?: number }) {
    return this.svc.getPriceCents(body.date, body.zoneId);
  }
}
