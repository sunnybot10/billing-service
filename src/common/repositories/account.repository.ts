import { Injectable } from '@nestjs/common';
import { Account } from '../models/account.model';

@Injectable()
export class AccountRepository {
  private readonly accounts = new Map<string, Account>();

  save(account: Account): Account {
    this.accounts.set(account.accountId, account);
    return account;
  }

  findById(id: string): Account | undefined {
    return this.accounts.get(id);
  }

  exists(id: string): boolean {
    return this.accounts.has(id);
  }

  findAll(): Account[] {
    return [...this.accounts.values()];
  }
}
