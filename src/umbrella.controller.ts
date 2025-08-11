import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { UmbrellaService } from './umbrella.service';

@Controller()
export class UmbrellaController {
  constructor(private service: UmbrellaService) {}

  @Get('availability')
  getAvailability(@Query('date') date: string) {
    return this.service.findAll(date);
  }

  @Post('hold')
  holdUmbrella(@Body() body: any) {
    return this.service.hold(body.id, body.bookedBy, body.date);
  }

  @Post('book')
  bookUmbrella(@Body() body: any) {
    return this.service.book(body.id);
  }
}
