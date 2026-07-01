import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { AccountRepository } from '../common/repositories/account.repository';
import { CreateAccountDto } from './dto/create-account.dto';
import { CurrenciesService } from '../currencies/currencies.service';
import { Account } from '../common/models/account.model';

@Injectable()
export class AccountsService {
  constructor(
    private readonly accountRepository: AccountRepository,
    private readonly currenciesService: CurrenciesService,
  ) {}

  create(dto: CreateAccountDto): Account {
    if (this.accountRepository.exists(dto.accountId)) {
      throw new ConflictException('Account already exists');
    }

    const currency = this.currenciesService.findByCode(dto.currency);

    if (!currency) {
      throw new NotFoundException('Currency not found');
    }

    const account: Account = {
      ...dto,
      createdAt: new Date(),
    };

    return this.accountRepository.save(account);
  }

  findById(accountId: string) {
    return this.accountRepository.findById(accountId);
  }

  findAll() {
    return this.accountRepository.findAll();
  }
}
