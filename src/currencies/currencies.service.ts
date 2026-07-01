import { ConflictException, Injectable } from '@nestjs/common';

import { CurrencyRepository } from '../common/repositories/currency.repository';
import { CreateCurrencyDto } from './dto/create-currency.dto';
import { Currency } from '../common/models/currency.model';

@Injectable()
export class CurrenciesService {
  constructor(private readonly repository: CurrencyRepository) {}

  create(dto: CreateCurrencyDto): Currency {
    if (this.repository.exists(dto.currency)) {
      throw new ConflictException('Currency already exists');
    }

    return this.repository.save(dto);
  }

  findByCode(code: string) {
    return this.repository.findByCode(code);
  }

  findAll() {
    return this.repository.findAll();
  }
}
