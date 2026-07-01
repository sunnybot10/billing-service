import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';

import { AccountsService } from '../accounts/accounts.service';
import { CurrenciesService } from '../currencies/currencies.service';

import { BillingCalculator } from './billing.calculator';
import { BillingService } from './billing.service';

describe('BillingService', () => {
  let service: BillingService;

  let accountsService: jest.Mocked<AccountsService>;
  let currenciesService: jest.Mocked<CurrenciesService>;
  let calculator: jest.Mocked<BillingCalculator>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BillingService,
        {
          provide: AccountsService,
          useValue: {
            findById: jest.fn(),
          },
        },
        {
          provide: CurrenciesService,
          useValue: {
            findByCode: jest.fn(),
          },
        },
        {
          provide: BillingCalculator,
          useValue: {
            calculate: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get(BillingService);

    accountsService = module.get(AccountsService);
    currenciesService = module.get(CurrenciesService);
    calculator = module.get(BillingCalculator);

    jest.clearAllMocks();
  });

  it('should throw NotFoundException when account does not exist', () => {
    accountsService.findById.mockReturnValue(undefined);

    expect(() =>
      service.calculate('abc', {
        billingPeriodStart: '2026-06-01',
        billingPeriodEnd: '2026-06-30',
        transactionCount: 100,
      }),
    ).toThrow(NotFoundException);
  });

  it('should throw NotFoundException when currency does not exist', () => {
    accountsService.findById.mockReturnValue({
      accountId: 'abc',
      currency: 'USD',
      transactionThreshold: 1000,
      discountDays: 30,
      discountRate: 10,
      createdAt: new Date(),
    });

    currenciesService.findByCode.mockReturnValue(undefined);

    expect(() =>
      service.calculate('abc', {
        billingPeriodStart: '2026-06-01',
        billingPeriodEnd: '2026-06-30',
        transactionCount: 100,
      }),
    ).toThrow(NotFoundException);
  });

  it('should throw BadRequestException when billing period is invalid', () => {
    accountsService.findById.mockReturnValue({
      accountId: 'abc',
      currency: 'USD',
      transactionThreshold: 1000,
      discountDays: 30,
      discountRate: 10,
      createdAt: new Date(),
    });

    currenciesService.findByCode.mockReturnValue({
      currency: 'USD',
      monthlyFeeGbp: 100,
    });

    expect(() =>
      service.calculate('abc', {
        billingPeriodStart: '2026-06-30',
        billingPeriodEnd: '2026-06-01',
        transactionCount: 100,
      }),
    ).toThrow(BadRequestException);
  });

  it('should delegate calculation to BillingCalculator', () => {
    const account = {
      accountId: 'abc',
      currency: 'USD',
      transactionThreshold: 1000,
      discountDays: 30,
      discountRate: 10,
      createdAt: new Date(),
    };

    const currency = {
      currency: 'USD',
      monthlyFeeGbp: 100,
    };

    const bill = {
      accountId: 'abc',
      billingPeriod: {
        start: '2026-06-01',
        end: '2026-06-30',
      },
      baseFee: 100,
      transactionFee: 4,
      subtotal: 104,
      discount: 10.4,
      total: 93.6,
    };

    accountsService.findById.mockReturnValue(account);
    currenciesService.findByCode.mockReturnValue(currency);
    calculator.calculate.mockReturnValue(bill);

    const result = service.calculate('abc', {
      billingPeriodStart: '2026-06-01',
      billingPeriodEnd: '2026-06-30',
      transactionCount: 1200,
    });

    expect(calculator.calculate).toHaveBeenCalledTimes(1);
    expect(result).toEqual(bill);

    const [accountArg, currencyArg, dtoArg] =
      calculator.calculate.mock.calls[0];

    expect(accountArg).toEqual(account);
    expect(currencyArg).toEqual(currency);
    expect(dtoArg).toEqual(
      expect.objectContaining({
        transactionCount: 1200,
      }),
    );

    expect(result).toEqual(bill);
  });
});
