export interface RequestItem {
  id?: string;
  item: string;
  brand?: string;
  description: string;
  supplier?: string;
  qty: number;
  unitPrice: number;
  totalPrice: number;
  remarks?: string;
}

export interface FundRequest {
  id: string;
  prfNo: string;
  date: string;
  requestingDepartment: string;
  requestedBy: string;
  designation: string;
  purpose: string;
  justification: string;
  estimatedAmount: number;
  receivedAmount?: number;
  actualAmount?: number;
  returnedAmount?: number;
  status: string;
  requestedBySignature?: string;
  notedBySignature?: string;
  approvedBySignature1?: string;
  approvedBySignature2?: string;
  userId: string;
  user: {
    id: string;
    email: string;
    name: string;
    designation: string;
    department: string;
    role: string;
  };
  items: RequestItem[];
  documents: Document[];
  approvals: Approval[];
  createdAt: string;
  updatedAt: string;
}

export interface Document {
  id: string;
  fundRequestId: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  uploadedAt: string;
}

export interface Approval {
  id: string;
  fundRequestId: string;
  approverId: string;
  name: string;
  signature?: string;
  date?: string;
  approvalType: string;
}

export interface CreateFundRequestInput {
  prfNo: string;
  date: string;
  requestingDepartment: string;
  requestedBy: string;
  designation: string;
  purpose: string;
  justification: string;
  estimatedAmount: number;
  priority?: string;
  budgetCode?: string;
  projectCode?: string;
  approvedBySignature1?: string;
  items: RequestItem[];
}

export interface UpdateFundRequestInput {
  purpose?: string;
  justification?: string;
  items?: RequestItem[];
  receivedAmount?: number;
  actualAmount?: number;
  returnedAmount?: number;
  status?: string;
  requestedBySignature?: string;
  notedBySignature?: string;
  approvedBySignature1?: string;
  approvedBySignature2?: string;
}
