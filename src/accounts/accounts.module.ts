import { Module } from '@nestjs/common';
import { AccountsController } from './accounts.controller';
import { AccountsService } from './accounts.service';
import { RepositoriesModule } from '../common/repositories/repositories.module';
import { CurrenciesModule } from '../currencies/currencies.module';

@Module({
  imports: [RepositoriesModule, CurrenciesModule],
  controllers: [AccountsController],
  providers: [AccountsService],
  exports: [AccountsService],
})
export class AccountsModule {}
