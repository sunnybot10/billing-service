import { IsNumber, IsString, Max, Min } from 'class-validator';

export class CreateAccountDto {
  @IsString()
  accountId: string;

  @IsString()
  currency: string;

  @IsNumber()
  @Min(0)
  transactionThreshold: number;

  @IsNumber()
  @Min(0)
  discountDays: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  discountRate: number;
}
