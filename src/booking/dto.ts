import { IsDateString, IsEmail, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class HoldDto {
  @IsDateString()
  date: string;

  @IsInt() @Min(1)
  umbrellaId: number;

  @IsOptional() @IsInt()
  minutes?: number;
}

export class BookDto {
  @IsInt() @Min(1)
  holdId: number;

  @IsString()
  customerName: string;

  @IsEmail()
  customerEmail: string;
}

export class CheckoutDto {
  @IsInt() @Min(1)
  holdId: number;

  @IsString()
  provider: 'stripe';
}
