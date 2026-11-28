/** Central pricing configuration. Amounts are stored in paise for payment providers. */
export const PRICING = {
  currency: 'INR',
  amountRupees: 499,
  amountPaise: 49900,
  billingModel: 'one_time' as const,
  label: 'One-time publishing fee',
};
