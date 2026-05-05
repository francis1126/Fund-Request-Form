export interface RequestItemInput {
  item: string;
  brand?: string;
  description: string;
  qty: number;
  unitPrice: number;
  totalPrice: number;
  remarks?: string;
}

export interface CreateFundRequestInput {
  prfNo: string;
  date: Date;
  requestingDepartment: string;
  requestedBy: string;
  designation: string;
  purpose: string;
  justification: string;
  estimatedAmount: number;
  priority?: string;
  budgetCode?: string;
  projectCode?: string;
  items: RequestItemInput[];
  userId: string;
}

export interface UpdateFundRequestInput {
  prfNo?: string;
  date?: Date;
  requestingDepartment?: string;
  requestedBy?: string;
  designation?: string;
  purpose?: string;
  justification?: string;
  items?: RequestItemInput[];
  receivedAmount?: number;
  actualAmount?: number;
  returnedAmount?: number;
  status?: string;
  requestedBySignature?: string;
  notedBySignature?: string;
  approvedBySignature1?: string;
  approvedBySignature2?: string;
}

export interface FundRequestResponse {
  success: boolean;
  message: string;
  data?: any;
}
