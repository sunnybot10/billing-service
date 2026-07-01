export interface BillResponse {
  accountId: string;

  billingPeriod: {
    start: string;
    end: string;
  };

  baseFee: number;

  transactionFee: number;

  subtotal: number;

  discount: number;

  total: number;
}
