import { BillingCalculator } from './billing.calculator';
import { Account } from '../common/models/account.model';
import { Currency } from '../common/models/currency.model';

describe('BillingCalculator', () => {
  let calculator: BillingCalculator;

  beforeEach(() => {
    calculator = new BillingCalculator();
  });

  const currency: Currency = {
    currency: 'USD',
    monthlyFeeGbp: 100,
  };

  const createAccount = (createdAt = new Date()): Account => ({
    accountId: 'acc-001',
    currency: 'USD',
    transactionThreshold: 1000,
    discountDays: 30,
    discountRate: 10,
    createdAt,
  });

  describe.each([
    {
      description: 'no excess transactions',
      transactionCount: 1000,
      expectedFee: 0,
      expectedTotal: 90,
    },
    {
      description: '200 excess transactions',
      transactionCount: 1200,
      expectedFee: 4,
      expectedTotal: 93.6,
    },
    {
      description: '500 excess transactions',
      transactionCount: 1500,
      expectedFee: 10,
      expectedTotal: 99,
    },
  ])('$description', ({ transactionCount, expectedFee, expectedTotal }) => {
    it(`calculates bill for ${transactionCount} transactions`, () => {
      const result = calculator.calculate(createAccount(), currency, {
        billingPeriodStart: '2026-06-01',
        billingPeriodEnd: '2026-06-30',
        transactionCount,
      });

      expect(result.baseFee).toBe(100);
      expect(result.transactionFee).toBe(expectedFee);
      expect(result.total).toBe(expectedTotal);
    });
  });

  it('does not apply discount after promotion expires', () => {
    const result = calculator.calculate(
      createAccount(new Date('2025-01-01')),
      currency,
      {
        billingPeriodStart: '2026-06-01',
        billingPeriodEnd: '2026-06-30',
        transactionCount: 1200,
      },
    );

    expect(result.discount).toBe(0);
    expect(result.total).toBe(104);
  });

  it('returns billing period', () => {
    const result = calculator.calculate(createAccount(), currency, {
      billingPeriodStart: '2026-06-01',
      billingPeriodEnd: '2026-06-30',
      transactionCount: 1000,
    });

    expect(result.billingPeriod).toEqual({
      start: '2026-06-01',
      end: '2026-06-30',
    });
  });
});
