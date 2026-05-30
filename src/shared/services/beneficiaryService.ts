import axiosInstance from '@services/api';
import {ENDPOINTS} from '@services/endpoints';

export interface IBeneficiary {
  id: string;
  wallet_id?: string;
  // Recipient's wallet id, used as `receiver_wallet_id` for wallet transfers.
  receiver_wallet_id?: string;
  // The beneficiary's QR code string. Passed to the enquiry endpoint to pay
  // them through the same flow as scanning their QR.
  code?: string;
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

export interface IBeneficiaryUser {
  id: string;
  first_name: string | null;
  last_name: string | null;
  email: string;
  phone_no: string;
  transaction_pin?: string | null;
}

// The beneficiary's QR, which carries the `code` used for payment enquiries.
export interface IBeneficiaryQr {
  name?: string;
  qr_type?: string;
  description?: string;
  is_active?: boolean;
  qr_image?: string;
  code?: string;
}

export interface ICreatedBeneficiary {
  id: string;
  user: string;
  qr?: IBeneficiaryQr;
  beneficiary_user: IBeneficiaryUser;
  beneficiary_id: string;
}

// Raw beneficiary item as it may arrive from the list/create endpoints. The
// recipient details can be flat or nested under `beneficiary_user`.
export interface IBeneficiaryApiItem {
  id: string;
  beneficiary_id?: string;
  wallet_id?: string;
  name?: string;
  first_name?: string | null;
  last_name?: string | null;
  email?: string;
  phone_no?: string;
  image?: string;
  qr?: IBeneficiaryQr;
  beneficiary_user?: IBeneficiaryUser;
}

// Maps a raw API beneficiary into the flat shape the UI renders.
export const mapBeneficiary = (item: IBeneficiaryApiItem): IBeneficiary => {
  const recipient = item.beneficiary_user;
  const firstName = recipient?.first_name ?? item.first_name ?? undefined;
  const lastName = recipient?.last_name ?? item.last_name ?? undefined;
  const fullName = `${firstName ?? ''} ${lastName ?? ''}`.trim();

  return {
    id: item.id,
    wallet_id: item.beneficiary_id ?? item.wallet_id,
    receiver_wallet_id: recipient?.id,
    code: item.qr?.code,
    name:
      item.name ||
      fullName ||
      recipient?.email ||
      recipient?.phone_no ||
      item.email ||
      item.phone_no,
    first_name: firstName,
    last_name: lastName,
    image: item.image ?? item.qr?.qr_image,
  };
};

// Normalizes the list response (which may paginate under `results` or `data`,
// or come back as a bare array) into the slice's expected shape.
export const extractBeneficiaries = (
  payload: unknown,
): {results: IBeneficiary[]; count: number} => {
  const container = payload as {
    results?: IBeneficiaryApiItem[];
    data?: IBeneficiaryApiItem[];
    count?: number;
  } | null;

  const rawList: IBeneficiaryApiItem[] = Array.isArray(payload)
    ? payload
    : container?.results ?? container?.data ?? [];

  const results = rawList.map(mapBeneficiary);
  return {results, count: container?.count ?? results.length};
};

export const beneficiaryService = {
  getBeneficiaries: () =>
    axiosInstance.get<IBeneficiaryListResponse>(ENDPOINTS.beneficiaries.list),

  addBeneficiary: (payload: AddBeneficiaryPayload) =>
    axiosInstance.post<ICreatedBeneficiary>(ENDPOINTS.beneficiaries.create, payload),

  getBeneficiary: (id: string) =>
    axiosInstance.get<IBeneficiary>(ENDPOINTS.beneficiaries.get(id)),
};
