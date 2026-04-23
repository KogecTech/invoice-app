export type InvoiceStatus = 'draft' | 'pending' | 'paid';

export interface Address {
  street: string;
  city: string;
  postCode: string;
  country: string;
}

export interface InvoiceItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Invoice {
  id: string;            // e.g. "RT3080"
  createdAt: string;     // ISO date string "2021-08-18"
  paymentDue: string;    // ISO date string "2021-09-20"
  description: string;   // project description
  paymentTerms: number;  // 1, 7, 14, 30
  clientName: string;
  clientEmail: string;
  status: InvoiceStatus;
  senderAddress: Address;
  clientAddress: Address;
  items: InvoiceItem[];
  total: number;
}