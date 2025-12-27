export type LeadStatus = 'New' | 'Contacted' | 'Interested' | 'Converted' | 'Lost';

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  status: LeadStatus;
  createdAt: string;
}

export interface LeadFormData {
  name: string;
  phone: string;
  email: string;
  status: LeadStatus;
}
