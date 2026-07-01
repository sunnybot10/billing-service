import { Injectable } from '@nestjs/common';
import { Currency } from '../models/currency.model';

@Injectable()
export class CurrencyRepository {
  private readonly currencies = new Map<string, Currency>();

  save(currency: Currency): Currency {
    this.currencies.set(currency.currency, currency);
    return currency;
  }

  findByCode(code: string): Currency | undefined {
    return this.currencies.get(code);
  }

  exists(code: string): boolean {
    return this.currencies.has(code);
  }

  findAll(): Currency[] {
    return [...this.currencies.values()];
  }
}
