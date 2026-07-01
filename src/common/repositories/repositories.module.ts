import { Module } from '@nestjs/common';

import { AccountRepository } from './account.repository';
import { CurrencyRepository } from './currency.repository';

@Module({
  providers: [AccountRepository, CurrencyRepository],
  exports: [AccountRepository, CurrencyRepository],
})
export class RepositoriesModule {}
