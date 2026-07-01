# Billing Service

A simple billing service built with NestJS and TypeScript for the BCB Group technical assessment.

## Requirements

- Node.js 22+
- npm

## Install

```bash
npm install
```

## Run

```bash
npm run start:dev
```

The API will be available at:

```
http://localhost:3000
```

## Run Tests

```bash
npm test
```

## Endpoints

### Create Currency

```http
POST /currencies
```

Example body:

```json
{
  "currency": "USD",
  "monthlyFeeGbp": 100
}
```

### Create Account

```http
POST /accounts
```

Example body:

```json
{
  "accountId": "acc-001",
  "currency": "USD",
  "transactionThreshold": 1000,
  "discountDays": 30,
  "discountRate": 10
}
```

### Calculate Bill

```http
POST /accounts/:accountId/bill
```

Example body:

```json
{
  "billingPeriodStart": "2026-06-01",
  "billingPeriodEnd": "2026-06-30",
  "transactionCount": 1200
}
```

## Notes

- Data is stored in memory, so restarting the application clears all currencies and accounts.
- Input validation is handled using `class-validator`.
- The billing response includes a breakdown of the calculation, including the base fee, transaction fee, discount, and total.