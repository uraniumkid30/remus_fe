import axiosInstance from '@services/api';
import {ENDPOINTS} from '@services/endpoints';

export interface IBeneficiary {
  id: string;
  wallet_id?: string;
  name?: string;
  first_name?: string;
  last_name?: string;
  bank_name?: string;
  image?: string;
}

export interface IBeneficiaryListResponse {
  count: number;
  results: IBeneficiary[];
}

export interface AddBeneficiaryPayload {
  code: string;
}

export const beneficiaryService = {
  getBeneficiaries: () =>
    axiosInstance.get<IBeneficiaryListResponse>(ENDPOINTS.beneficiaries.list),

  addBeneficiary: (payload: AddBeneficiaryPayload) =>
    axiosInstance.post<IBeneficiary>(ENDPOINTS.beneficiaries.create, payload),

  getBeneficiary: (id: string) =>
    axiosInstance.get<IBeneficiary>(ENDPOINTS.beneficiaries.get(id)),
};
