import axiosInstance from '@services/api';
import {ENDPOINTS} from '@services/endpoints';

export interface IBankDetail {
  id: string;
  owner: string | null;
  owner_name: string;
  account_id: string | null;
  account_name: string | null;
  account_number: string | null;
  bank_name: string;
  bank_code: string | null;
  payment_provider: string;
  account_type: 'virtual' | 'normal';
  recipient_code: string | null;
  currency: string;
  is_active: boolean;
  purpose: 'withdrawal' | 'deposit';
  created_at: string;
  updated_at: string;
}

export interface IBankListItem {
  id: number;
  name: string;
  slug: string;
  code: string;
  longcode: string;
  gateway: string | null;
  pay_with_bank: boolean;
  supports_transfer: boolean;
  active: boolean;
  country: string;
  currency: string;
  type: string;
  is_deleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AddBankDetailPayload {
  bank_name: string;
  account_number: string;
  account_name?: string;
  bank_code: string;
  payment_provider: string;
  account_type: 'virtual' | 'normal';
  currency: string;
  purpose: 'withdrawal' | 'deposit';
}

export const bankDetailService = {
  listBanks: () =>
    axiosInstance.get<IBankListItem[]>(ENDPOINTS.wallet.listBanks),

  getBankDetails: () =>
    axiosInstance.get<IBankDetail[]>(ENDPOINTS.wallet.bankDetails),

  addBankDetail: (payload: AddBankDetailPayload) =>
    axiosInstance.post<IBankDetail>(ENDPOINTS.wallet.bankDetails, payload),

  getBankDetail: (id: string) =>
    axiosInstance.get<IBankDetail>(ENDPOINTS.wallet.bankDetail(id)),

  updateBankDetail: (id: string, payload: Partial<AddBankDetailPayload>) =>
    axiosInstance.patch<IBankDetail>(ENDPOINTS.wallet.bankDetail(id), payload),

  deleteBankDetail: (id: string) =>
    axiosInstance.delete(ENDPOINTS.wallet.bankDetail(id)),

  getActiveWithdrawalAccount: () =>
    axiosInstance.get<IBankDetail>(ENDPOINTS.wallet.activeWithdrawal),

  getDepositAccounts: () =>
    axiosInstance.get<IBankDetail[]>(ENDPOINTS.wallet.depositAccounts),

  setActiveWithdrawal: (id: string) =>
    axiosInstance.post<IBankDetail>(ENDPOINTS.wallet.setActiveWithdrawal(id)),

  directWithdrawal: (id: string, amount: string) =>
    axiosInstance.post(ENDPOINTS.wallet.directWithdrawal(id), {amount}),

  directDebit: (id: string, amount: string) =>
    axiosInstance.post(ENDPOINTS.wallet.directDebit(id), {amount}),
};
