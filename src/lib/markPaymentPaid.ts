import { supabaseAdmin } from '@/lib/supabaseAdmin';

export async function markPaymentPaid(orderId: string, paymentId: string, amount: number, currency: string) {
  const { data: payment, error: lookupError } = await supabaseAdmin.from('payments').select('id,invitation_id,amount_paise,currency')
    .eq('provider_order_id', orderId).maybeSingle();
  if (lookupError) return { error: lookupError.message, status: 500 } as const;
  if (!payment) return { error: 'Payment order not found', status: 404 } as const;
  if (payment.amount_paise !== amount || payment.currency !== currency) return { error: 'Payment amount or currency does not match', status: 400 } as const;

  const { error: paymentError } = await supabaseAdmin.from('payments').update({ status: 'paid', provider_payment_id: paymentId })
    .eq('id', payment.id);
  if (paymentError) return { error: paymentError.message, status: 500 } as const;
  const { error: invitationError } = await supabaseAdmin.from('invitations').update({ status: 'paid' }).eq('id', payment.invitation_id);
  if (invitationError) return { error: invitationError.message, status: 500 } as const;
  return { error: null, status: 200 } as const;
}
