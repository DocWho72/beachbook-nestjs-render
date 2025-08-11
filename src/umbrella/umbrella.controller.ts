import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { UmbrellaService } from './umbrella.service';

@Controller('umbrellas')
export class UmbrellaController {
  constructor(private readonly service: UmbrellaService) {}

  @Get()
  findAll() { return this.service.findAll(); }

  @Post('seed')
  seed(@Query('rows') rows=3, @Query('cols') cols=12) {
    return this.service.createGrid(Number(rows), Number(cols));
  }

  @Post('move')
  move(@Body() body: { id: number, x: number, y: number }) {
    return this.service.updatePosition(body.id, body.x, body.y);
  }
}
