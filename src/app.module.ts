import { Module, OnApplicationBootstrap } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

import { Umbrella } from './entities/umbrella.entity';
import { Booking } from './entities/booking.entity';
import { Zone } from './entities/zone.entity';
import { Rate } from './entities/rate.entity';

import { UmbrellaModule } from './umbrella/umbrella.module';
import { BookingModule } from './booking/booking.module';
import { PricingModule } from './pricing/pricing.module';
import { PaymentModule } from './payment/payment.module';
import { SeedService } from './bootstrap/seed.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      useFactory: () => {
        const url = process.env.DATABASE_URL;
        if (url && url.startsWith('postgres')) {
          return {
            type: 'postgres',
            url,
            entities: [Umbrella, Booking, Zone, Rate],
            synchronize: true
          } as any;
        }
        return {
          type: 'sqlite',
          database: 'db.sqlite',
          entities: [Umbrella, Booking, Zone, Rate],
          synchronize: true
        } as any;
      }
    }),
    ServeStaticModule.forRoot({ rootPath: join(__dirname, '..', 'public') }),
    UmbrellaModule,
    PricingModule,
    BookingModule,
    PaymentModule
  ],
  providers: [SeedService]
})
export class AppModule implements OnApplicationBootstrap {
  constructor(private seeder: SeedService) {}
  async onApplicationBootstrap() {
    await this.seeder.seedIfEmpty();
  }
}
