import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Zone } from '../entities/zone.entity';
import { Rate } from '../entities/rate.entity';
import { PricingService } from './pricing.service';
import { PricingController } from './pricing.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Zone, Rate])],
  providers: [PricingService],
  controllers: [PricingController],
  exports: [PricingService]
})
export class PricingModule {}
