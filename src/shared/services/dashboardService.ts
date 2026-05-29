import axiosInstance from '@services/api';
import {ENDPOINTS} from '@services/endpoints';
import {IWallet} from '@features/home/slices/walletSlice';
import {ITransaction} from '@services/walletService';

export interface DashboardResponse {
  wallet?: IWallet;
  recent_transactions?: ITransaction[];
}

export const dashboardService = {
  getDashboard: () =>
    axiosInstance.get<DashboardResponse>(ENDPOINTS.dashboard.get),
};
