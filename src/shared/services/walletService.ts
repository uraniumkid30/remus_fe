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

export interface QrEnquiryPayload {
  code: string;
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
    first_name: string;
    last_name: string;
    email: string;
    phone_no: string;
    role: string;
  };
}

export const walletService = {
  transfer: (payload: TransferPayload) =>
    axiosInstance.post<TransferResponse>(ENDPOINTS.wallet.transfer, payload),

  getTransactions: () =>
    axiosInstance.get<TransactionsResponse>(ENDPOINTS.wallet.transactions),

  getTransaction: (id: string) =>
    axiosInstance.get<ITransaction>(ENDPOINTS.wallet.transaction(id)),

  qrEnquiry: (payload: QrEnquiryPayload) =>
    axiosInstance.post<QrEnquiryResponse>(ENDPOINTS.qr.enquiry, payload),

  qrPayment: (payload: { amount: string; code: string }) =>
    axiosInstance.post(ENDPOINTS.qr.transaction, payload),
};