import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { AccountsService } from '../accounts/accounts.service';
import { CurrenciesService } from '../currencies/currencies.service';

import { BillingCalculator } from './billing.calculator';
import { CalculateBillDto } from './dto/calculate-bill.dto';

@Injectable()
export class BillingService {
  constructor(
    private readonly accountsService: AccountsService,
    private readonly currenciesService: CurrenciesService,
    private readonly calculator: BillingCalculator,
  ) {}

  calculate(accountId: string, dto: CalculateBillDto) {
    const account = this.accountsService.findById(accountId);

    if (!account) {
      throw new NotFoundException('Account not found');
    }

    const currency = this.currenciesService.findByCode(account.currency);

    if (!currency) {
      throw new NotFoundException('Currency not found');
    }

    if (new Date(dto.billingPeriodEnd) < new Date(dto.billingPeriodStart)) {
      throw new BadRequestException(
        'Billing period end must be after billing period start',
      );
    }

    return this.calculator.calculate(account, currency, dto);
  }
}
