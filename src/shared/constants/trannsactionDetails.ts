export interface ITransactionDetails {
  id: number,
  name: string,
  image: string,
  type: string
  amount: string
  date: string
  description?: string
  status?: string
  charges?: string
  total?: string
  transactionId?: string
  wallet_id?: string
}

export const transactionDetails: ITransactionDetails[] = [
  {
    id: 1,
    name: 'Ngozi Rachael',
    type: 'Debit',
    amount: '$150.00',
    image: '',
    date: '23rd Feb 2022',
    description: 'Payment for services',
    status: 'Completed',
    charges: '$0.00',
    total: '$150.00',
    transactionId: 'TRX-001-22-02-23'
  },
  {
    id: 2,
    image: '',
    name: 'Amaechi Emmanuel',
    type: 'Credit',
    amount: '$700.00',
    date: '24th Mar 2022',
    description: 'Payment received',
    status: 'Completed',
    charges: '$0.00',
    total: '$700.00',
    transactionId: 'TRX-002-22-03-24'
  },
  {
    id: 3,
    image: '',
    name: 'Onyekachukwu Emeka',
    type: 'Debit',
    amount: '$800.00',
    date: '1st Apr 2022',
    description: 'Purchase payment',
    status: 'Completed',
    charges: '$5.00',
    total: '$805.00',
    transactionId: 'TRX-003-22-04-01'
  },
  {
    id: 4,
    image: '',
    name: 'Ngozi Rachael',
    type: 'Debit',
    amount: '$150.00',
    date: '23rd Feb 2022',
    description: 'Monthly subscription',
    status: 'Completed',
    charges: '$0.00',
    total: '$150.00',
    transactionId: 'TRX-004-22-02-23'
  },
  {
    id: 5,
    image: '',
    name: 'Amaechi Emmanuel',
    type: 'Credit',
    amount: '$700.00',
    date: '24th Mar 2022',
    description: 'Refund',
    status: 'Completed',
    charges: '$0.00',
    total: '$700.00',
    transactionId: 'TRX-005-22-03-24'
  },
  {
    id: 6,
    image: '',
    name: 'Onyekachukwu Emeka',
    type: 'Debit',
    amount: '$800.00',
    date: '1st Apr 2022',
    description: 'Invoice payment',
    status: 'Pending',
    charges: '$10.00',
    total: '$810.00',
    transactionId: 'TRX-006-22-04-01'
  },
  {
    id: 7,
    image: '',
    name: 'Ngozi Rachael',
    type: 'Debit',
    amount: '$150.00',
    date: '23rd Feb 2022',
    description: 'Utility bill',
    status: 'Completed',
    charges: '$2.50',
    total: '$152.50',
    transactionId: 'TRX-007-22-02-23'
  },
  {
    id: 8,
    image: '',
    name: 'Amaechi Emmanuel',
    type: 'Credit',
    amount: '$700.00',
    date: '24th Mar 2022',
    description: 'Salary payment',
    status: 'Completed',
    charges: '$0.00',
    total: '$700.00',
    transactionId: 'TRX-008-22-03-24'
  },
  {
    id: 9,
    image: '',
    name: 'Onyekachukwu Emeka',
    type: 'Debit',
    amount: '$800.00',
    date: '1st Apr 2022',
    description: 'Equipment purchase',
    status: 'Failed',
    charges: '$0.00',
    total: '$800.00',
    transactionId: 'TRX-009-22-04-01'
  },
  {
    id: 10,
    image: '',
    name: 'Ngozi Rachael',
    type: 'Debit',
    amount: '$150.00',
    date: '23rd Feb 2022',
    description: 'Office rent',
    status: 'Completed',
    charges: '$0.00',
    total: '$150.00',
    transactionId: 'TRX-010-22-02-23'
  },
  {
    id: 11,
    image: '',
    name: 'Amaechi Emmanuel',
    type: 'Credit',
    amount: '$700.00',
    date: '24th Mar 2022',
    description: 'Client payment',
    status: 'Completed',
    charges: '$0.00',
    total: '$700.00',
    transactionId: 'TRX-011-22-03-24'
  },
  {
    id: 12,
    image: '',
    name: 'Onyekachukwu Emeka',
    type: 'Debit',
    amount: '$800.00',
    date: '1st Apr 2022',
    description: 'Software license',
    status: 'Processing',
    charges: '$15.00',
    total: '$815.00',
    transactionId: 'TRX-012-22-04-01'
  },
  {
    id: 13,
    image: '',
    name: 'Ngozi Rachael',
    type: 'Debit',
    amount: '$150.00',
    date: '23rd Feb 2022',
    description: 'Training fees',
    status: 'Completed',
    charges: '$0.00',
    total: '$150.00',
    transactionId: 'TRX-013-22-02-23'
  },
  {
    id: 14,
    image: '',
    name: 'Amaechi Emmanuel',
    type: 'Credit',
    amount: '$700.00',
    date: '24th Mar 2022',
    description: 'Project milestone payment',
    status: 'Completed',
    charges: '$7.00',
    total: '$693.00',
    transactionId: 'TRX-014-22-03-24'
  },
  {
    id: 15,
    image: '',
    name: 'Onyekachukwu Emeka',
    type: 'Debit',
    amount: '$800.00',
    date: '1st Apr 2022',
    description: 'Consulting services',
    status: 'Completed',
    charges: '$0.00',
    total: '$800.00',
    transactionId: 'TRX-015-22-04-01'
  },
];

export interface IBeneficiaryDetails {
  image: string,
  id: number,
  name: string,
  bankName: string
}

export const beneficiaryDetails: IBeneficiaryDetails[]  = [
  {
    image: '',
    id: 1,
    name: 'Ngozi Rachael',
    bankName: 'Access'
  },
  {
    image: '',
    id: 2,
    name: 'Amaechi Emmanuel',
    bankName: 'Opay'
  },
  {
    image: '',
    id: 3,
    name: 'Onyekachukwu Emeka',
    bankName: 'UBA'
  },
  {
    image: '',
    id: 4,
    name: 'Ngozi Rachael',
    bankName: 'GTB'
  },
  {
    image: '',
    id: 5,
    name: 'Amaechi Emmanuel',
    bankName: 'Union bank'
  },
  {
    image: '',
    id: 6,
    name: 'Onyekachukwu Emeka',
    bankName: 'Unity bank'
  },
  {
    image: '',
    id: 7,
    name: 'Ngozi Rachael',
    bankName: 'Polaris bank'
  },
  {
    image: '',
    id: 8,
    name: 'Amaechi Emmanuel',
    bankName: 'Keystone Bank'
  },
  {
    image: '',
    id: 9,
    name: 'Onyekachukwu Emeka',
    bankName: 'Stanbic Bank'
  },
  {
    image: '',
    id: 10,
    name: 'Ngozi Rachael',
    bankName: 'Access'
  },
  {
    image: '',
    id: 11,
    name: 'Amaechi Emmanuel',
    bankName: 'Uba'
  },
  {
    image: '',
    id: 12,
    name: 'Onyekachukwu Emeka',
    bankName: 'Stanbic Bank'
  },
  {
    image: '',
    id: 13,
    name: 'Ngozi Rachael',
    bankName: 'Union bank'
  },
  {
    image: '',
    id: 14,
    name: 'Amaechi Emmanuel',
    bankName: 'GTB'
  },
  {
    image: '',
    id: 15,
    name: 'Onyekachukwu Emeka',
    bankName: 'Access'
  },
];
