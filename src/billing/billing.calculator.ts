import { Injectable } from '@nestjs/common';
import { Account } from '../common/models/account.model';
import { Currency } from '../common/models/currency.model';
import { CalculateBillDto } from './dto/calculate-bill.dto';
import { BillResponse } from './models/bill-response.model';
import { TRANSACTION_FEE_PER_EXCESS } from '../common/constants/billing.constants';

@Injectable()
export class BillingCalculator {
  calculate(
    account: Account,
    currency: Currency,
    dto: CalculateBillDto,
  ): BillResponse {
    const baseFee = currency.monthlyFeeGbp;

    const excessTransactions = Math.max(
      dto.transactionCount - account.transactionThreshold,
      0,
    );

    const transactionFee = excessTransactions * TRANSACTION_FEE_PER_EXCESS;

    const subtotal = baseFee + transactionFee;

    const promotionEnds = new Date(account.createdAt);
    promotionEnds.setDate(promotionEnds.getDate() + account.discountDays);

    const billingEnd = new Date(dto.billingPeriodEnd);

    const discount =
      billingEnd <= promotionEnds ? subtotal * (account.discountRate / 100) : 0;

    const total = subtotal - discount;
    const round = (value: number): number => Number(value.toFixed(2));

    return {
      accountId: account.accountId,
      billingPeriod: {
        start: dto.billingPeriodStart,
        end: dto.billingPeriodEnd,
      },
      baseFee: round(baseFee),
      transactionFee: round(transactionFee),
      subtotal: round(subtotal),
      discount: round(discount),
      total: round(total),
    };
  }
}
