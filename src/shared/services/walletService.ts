import axiosInstance from '@services/api';
import {ENDPOINTS} from '@services/endpoints';

export interface TransferPayload {
  amount: string;
  receiver_wallet_id: string;
}

export interface TransferResponse {
  transaction_id: string;
  status: string;
  amount: string;
}

export interface ITransaction {
  id: string;
  reference: string;
  amount: string;
  amount_paid: string;
  transaction_date: string;
  created_at: string;
  receiver: string | null;
  receiver_user_id: string | null;
  sender: string | null;
  sender_user_id: string | null;
  category: string;
  currency: string;
  status: string;
  metadata: Record<string, any>;
  // optional fields that may appear on enriched responses
  narration?: string;
  fee?: string;
  counterpart_name?: string;
  counterpart_wallet_id?: string;
}

export interface TransactionsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  data: ITransaction[];
}

/**
 * Works out whether a transaction is money coming in (Credit) or going out
 * (Debit) for the current user.
 *
 * Self-funded flows like a wallet top-up have the same sender and receiver
 * (you), so a sender-presence check alone misreads them as a Debit — category
 * is the reliable signal there. Transfers/payments fall back to comparing the
 * current user against the sender/receiver.
 */
export const isCreditTransaction = (
  t: ITransaction,
  currentUserId?: string | null,
): boolean => {
  const category = t.category?.toLowerCase() ?? '';

  // Money in: top-ups, deposits, refunds.
  if (/topup|deposit|fund|refund/.test(category)) {
    return true;
  }
  // Money out: withdrawals.
  if (/withdraw/.test(category)) {
    return false;
  }
  // Transfers/payments: direction relative to the current user.
  if (currentUserId) {
    if (t.receiver_user_id === currentUserId && t.sender_user_id !== currentUserId) {
      return true;
    }
    if (t.sender_user_id === currentUserId) {
      return false;
    }
  }
  // Fallback: treat an absent sender as money coming in.
  return !t.sender || t.sender_user_id === '-';
};

export type QrEnquiryType = 'transaction' | 'beneficiary';

export interface QrEnquiryPayload {
  code: string;
  enquiry_type: QrEnquiryType;
}

export interface QrEnquiryTransaction {
  id: string;
  status: string;
  reference: string;
}

export interface QrEnquiryResponse {
  qr: {
    name: string;
    qr_type: string;
    description: string;
    is_active: boolean;
    qr_image: string;
  };
  user: {
    id: string;
    first_name: string | null;
    last_name: string | null;
    email: string;
    phone_no: string;
    transaction_pin: string | null;
  };
  // Present on the transaction enquiry flow; null for the beneficiary flow.
  transaction_id: QrEnquiryTransaction | null;
  amount: string | null;
}

export interface QrPaymentResponse {
  id: string;
  transaction_id: string;
  status: string;
  receiver: string;
  created_at: string;
  transaction_date: string;
  amount: string;
  amount_paid: string;
  currency: string;
  qr_id: string;
  qr_image_link: string;
  metadata: Record<string, any>;
}

export interface QrRequestPaymentResponse {
  name: string;
  qr_type: string;
  description: string | null;
  is_active: boolean;
  qr_image: string;
  code: string;
}

export const walletService = {
  transfer: (payload: TransferPayload) =>
    axiosInstance.post<TransferResponse>(ENDPOINTS.wallet.transfer, payload),

  requestPayment: (payload: {amount: number}) =>
    axiosInstance.post<QrRequestPaymentResponse>(
      ENDPOINTS.qr.requestPayment,
      payload,
    ),

  getTransactions: () =>
    axiosInstance.get<TransactionsResponse>(ENDPOINTS.wallet.transactions),

  getTransaction: (id: string) =>
    axiosInstance.get<ITransaction>(ENDPOINTS.wallet.transaction(id)),

  qrEnquiry: (payload: QrEnquiryPayload) =>
    axiosInstance.post<QrEnquiryResponse>(ENDPOINTS.qr.enquiry, payload),

  qrPayment: (payload: {
    amount: string;
    code: string;
    transaction_id?: string;
    transaction_pin?: string;
  }) => axiosInstance.post<QrPaymentResponse>(ENDPOINTS.qr.transaction, payload),
};