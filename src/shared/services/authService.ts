import axiosInstance from '@services/api';
import {ENDPOINTS} from '@services/endpoints';

export interface RegisterPayload {
  phone_no: string;
  first_name: string;
  last_name: string;
  email?: string;
}

export interface ConfirmRegistrationPayload {
  pin: string;
  email: string;
}

export interface LoginPayload {
  username: string;
  password: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface RefreshTokenPayload {
  refresh: string;
}

export interface RefreshTokenResponse {
  access: string;
  refresh?: string;
}

export interface LoginResponse {
  tokens: AuthTokens;
  id: string;
  username: string;
  profile: {
    profile_picture: string;
    date_of_birth: string | null;
    show_dob_public: boolean;
    customer_id: string;
  };
  wallet: {
    id: string;
    wallet_id: string;
    amount: string;
    bonus: string;
    status: string;
    currency: string;
    virtual_account_id: string;
    virtual_bank: string;
    overdraft_limit: string;
    overdraft: string;
    allow_overdraft: boolean;
    owner: string;
    created_at: string;
    updated_at: string;
  };
  current_tier: {
    tier: string;
    level: number;
    required_percentage: number;
    progress: number;
    completed: string[];
    missing: string[];
    eligible_for_upgrade: boolean;
    weighted_score: number;
    total_weight: number;
  };
  next_tier: {
    next_tier: string;
    level: number;
    description: string;
    required_percentage: number;
    requirements: any[];
  };
  qr: {
    name: string;
    qr_type: string;
    description: string;
    is_active: boolean;
    qr_image: string;
  };
}

export interface IQrResponse {
  name: string;
  qr_type: string;
  description: string;
  is_active: boolean;
  qr_image: string;
}

export interface ProfileResponse {
  user: {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    phone_no: string;
    role: string;
    profile: {
      profile_picture: string;
      date_of_birth: string | null;
      show_dob_public: boolean;
      customer_id: string;
    };
    qr: IQrResponse;
    business: null;
    wallet: {
      wallet_id: string;
      amount: string;
      bonus: string;
      status: string;
      currency: string;
    };
  };
  current_tier: LoginResponse['current_tier'];
  next_tier: LoginResponse['next_tier'];
  documents: {
    id: string;
    type: string;
    name: string;
    category: string;
    data: string;
    document: string | null;
    is_verified: boolean;
    expires_at: string | null;
    issued_at: string | null;
    owner: string;
  }[];
}

export interface BvnVerificationPayload {
  email: string;
  bvn: string;
}

export interface SetPasskeyPayload {
  passphrase: string;
  email: string;
}

export interface UpdateProfilePayload {
  user?: Partial<{
    email: string;
    first_name: string;
    last_name: string;
    date_of_birth: string;
    gender: string;
    address: string;
    transaction_pin: string;
  }>;
}

export const authService = {
  register: (payload: RegisterPayload) =>
    axiosInstance.post(ENDPOINTS.auth.register, payload),

  confirmRegistration: (payload: ConfirmRegistrationPayload) =>
    axiosInstance.post(ENDPOINTS.auth.confirmRegistration, payload),

  login: (payload: LoginPayload) =>
    axiosInstance.post<LoginResponse>(ENDPOINTS.auth.login, payload),

  refreshToken: (payload: RefreshTokenPayload) =>
    axiosInstance.post<RefreshTokenResponse>(
      ENDPOINTS.auth.refreshToken,
      payload,
    ),

  getProfile: () =>
    axiosInstance.get<ProfileResponse>(ENDPOINTS.auth.profile),

  bvnVerification: (payload: BvnVerificationPayload) =>
    axiosInstance.post(ENDPOINTS.auth.bvnVerification, payload),

  setPasskey: (payload: SetPasskeyPayload) =>
    axiosInstance.post(ENDPOINTS.auth.setPasskey, payload),

  updateProfile: (payload: UpdateProfilePayload) =>
    axiosInstance.patch<ProfileResponse>(ENDPOINTS.auth.profile, payload),

  uploadImage: (payload: {uri: string; email: string; fileName?: string; type?: string}) => {
    const formData = new FormData();
    formData.append('file', {
      uri: payload.uri,
      name: payload.fileName || `profile-${Date.now()}.jpg`,
      type: payload.type || 'image/jpeg',
    } as any);
    formData.append('email', payload.email);
    return axiosInstance.post(ENDPOINTS.auth.uploadImage, formData);
  },
};