import { IsNumber, IsPositive, IsString } from 'class-validator';

export class CreateCurrencyDto {
  @IsString()
  currency: string;

  @IsNumber()
  @IsPositive()
  monthlyFeeGbp: number;
}
