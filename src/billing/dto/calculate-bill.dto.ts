import { IsDateString, IsInt, Min } from 'class-validator';

export class CalculateBillDto {
  @IsDateString()
  billingPeriodStart: string;

  @IsDateString()
  billingPeriodEnd: string;

  @IsInt()
  @Min(0)
  transactionCount: number;
}
