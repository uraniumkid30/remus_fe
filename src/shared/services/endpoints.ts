export const ENDPOINTS = {
  auth: {
    register: '/api/v1/auth/register/',
    confirmRegistration: '/api/v1/auth/confirm/registration/',
    login: '/api/v1/auth/login/',
    bvnVerification: '/api/v1/auth/bvn/verification/',
    setPasskey: '/api/v1/auth/complete/registration/',
    profile: '/api/v1/auth/user/profile/',
  },
  dashboard: {
    get: '/api/v1/dashboard/',
  },
  wallet: {
    transfer: '/api/v1/wallet/transfer/',
    transactions: '/api/v1/wallet/transactions/',
    transaction: (id: string) => `/api/v1/wallet/transactions/${id}/`,
    bankDetails: '/api/v1/wallet/bank-details/',
    bankDetail: (id: string) => `/api/v1/wallet/bank-details/${id}/`,
    listBanks: '/api/v1/wallet/bank-details/list_banks/',
    activeWithdrawal: '/api/v1/wallet/bank-details/',
    depositAccounts: '/api/v1/wallet/bank-details/',
    setActiveWithdrawal: (id: string) => `/api/v1/wallet/bank-details/${id}/set_active/`,
    deactivateBankDetail: (id: string) => `/api/v1/wallet/bank-details/${id}/deactivate/`,
    directWithdrawal: (id: string) => `/api/v1/wallet/bank-details/${id}/direct_withdrawal/`,
    directDebit: (id: string) => `/api/v1/wallet/bank-details/${id}/direct_debit/`,
  },
  qr: {
    transaction: '/api/v1/qr/transactions/',
    enquiry: '/api/v1/qr/enquiry/',
  },
  beneficiaries: {
    list: '/api/v1/beneficiaries/',
    create: '/api/v1/beneficiaries/',
    get: (id: string) => `/api/v1/beneficiaries/${id}/`,
  },
};
