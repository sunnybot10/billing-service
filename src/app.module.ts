import { Module } from '@nestjs/common';
import { AccountsModule } from './accounts/accounts.module';
import { BillingModule } from './billing/billing.module';
import { CurrenciesModule } from './currencies/currencies.module';

@Module({
  imports: [AccountsModule, BillingModule, CurrenciesModule],
})
export class AppModule {}
