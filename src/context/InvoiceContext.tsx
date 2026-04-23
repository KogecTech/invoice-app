import {
  createContext,
  useReducer,
  useEffect,
} from 'react';
import type { Invoice, InvoiceStatus } from '../types/invoice';
import { sampleInvoices } from '../data/sampleInvoices';
import { generateId } from '../utils/generateId';

interface InvoiceState {
  invoices: Invoice[];
  filter: InvoiceStatus | 'all';
}

type Action =
  | { type: 'SET_INVOICES'; payload: Invoice[] }
  | { type: 'ADD_INVOICE'; payload: Invoice }
  | { type: 'UPDATE_INVOICE'; payload: Invoice }
  | { type: 'DELETE_INVOICE'; payload: string }
  | { type: 'MARK_PAID'; payload: string }
  | { type: 'SET_FILTER'; payload: InvoiceStatus | 'all' };

function invoiceReducer(state: InvoiceState, action: Action): InvoiceState {
  switch (action.type) {
    case 'SET_INVOICES':
      return { ...state, invoices: action.payload };
    case 'ADD_INVOICE':
      return { ...state, invoices: [action.payload, ...state.invoices] };
    case 'UPDATE_INVOICE':
      return {
        ...state,
        invoices: state.invoices.map(inv =>
          inv.id === action.payload.id ? action.payload : inv
        ),
      };
    case 'DELETE_INVOICE':
      return {
        ...state,
        invoices: state.invoices.filter(inv => inv.id !== action.payload),
      };
    case 'MARK_PAID':
      return {
        ...state,
        invoices: state.invoices.map(inv =>
          inv.id === action.payload ? { ...inv, status: 'paid' } : inv
        ),
      };
    case 'SET_FILTER':
      return { ...state, filter: action.payload };
    default:
      return state;
  }
}

export interface InvoiceContextType {
  invoices: Invoice[];
  filter: InvoiceStatus | 'all';
  filteredInvoices: Invoice[];
  addInvoice: (data: Omit<Invoice, 'id'>) => void;
  updateInvoice: (invoice: Invoice) => void;
  deleteInvoice: (id: string) => void;
  markAsPaid: (id: string) => void;
  setFilter: (filter: InvoiceStatus | 'all') => void;
  getInvoice: (id: string) => Invoice | undefined;
}

// eslint-disable-next-line react-refresh/only-export-components
export const InvoiceContext = createContext<InvoiceContextType | null>(null);

export function InvoiceProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(invoiceReducer, {
    invoices: [],
    filter: 'all',
  });

  useEffect(() => {
    const saved = localStorage.getItem('invoices');
    if (saved) {
      dispatch({ type: 'SET_INVOICES', payload: JSON.parse(saved) });
    } else {
      dispatch({ type: 'SET_INVOICES', payload: sampleInvoices });
    }
  }, []);

  useEffect(() => {
    if (state.invoices.length > 0) {
      localStorage.setItem('invoices', JSON.stringify(state.invoices));
    }
  }, [state.invoices]);

  const filteredInvoices =
    state.filter === 'all'
      ? state.invoices
      : state.invoices.filter(inv => inv.status === state.filter);

  function addInvoice(data: Omit<Invoice, 'id'>) {
    const newInvoice: Invoice = { ...data, id: generateId() };
    dispatch({ type: 'ADD_INVOICE', payload: newInvoice });
  }

  function updateInvoice(invoice: Invoice) {
    dispatch({ type: 'UPDATE_INVOICE', payload: invoice });
  }

  function deleteInvoice(id: string) {
    dispatch({ type: 'DELETE_INVOICE', payload: id });
  }

  function markAsPaid(id: string) {
    dispatch({ type: 'MARK_PAID', payload: id });
  }

  function setFilter(filter: InvoiceStatus | 'all') {
    dispatch({ type: 'SET_FILTER', payload: filter });
  }

  function getInvoice(id: string) {
    return state.invoices.find(inv => inv.id === id);
  }

  return (
    <InvoiceContext.Provider
      value={{
        invoices: state.invoices,
        filter: state.filter,
        filteredInvoices,
        addInvoice,
        updateInvoice,
        deleteInvoice,
        markAsPaid,
        setFilter,
        getInvoice,
      }}
    >
      {children}
    </InvoiceContext.Provider>
  );
}