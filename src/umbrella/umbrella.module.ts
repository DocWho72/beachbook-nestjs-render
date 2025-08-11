import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Umbrella } from '../entities/umbrella.entity';
import { Zone } from '../entities/zone.entity';
import { UmbrellaService } from './umbrella.service';
import { UmbrellaController } from './umbrella.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Umbrella, Zone])],
  controllers: [UmbrellaController],
  providers: [UmbrellaService],
  exports: [UmbrellaService]
})
export class UmbrellaModule {}
