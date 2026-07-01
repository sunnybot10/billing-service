export interface Account {
  accountId: string;
  currency: string;
  transactionThreshold: number;
  discountDays: number;
  discountRate: number;
  createdAt: Date;
}
