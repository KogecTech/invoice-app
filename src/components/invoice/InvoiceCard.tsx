import { useNavigate } from 'react-router-dom';
import type { Invoice } from '../../types/invoice';
import StatusBadge from '../ui/StatusBadge';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate } from '../../utils/formatDate';

interface Props {
  invoice: Invoice;
}

export default function InvoiceCard({ invoice }: Props) {
  const navigate = useNavigate();

  return (
    <article
      onClick={() => navigate(`/invoices/${invoice.id}`)}
      className="
        w-full
        bg-white dark:bg-[#1E2139]
        rounded-lg
        border border-transparent
        hover:border-[#7C5DFA]
        cursor-pointer
        transition-all duration-200
        shadow-[0px_10px_10px_-10px_rgba(72,84,159,0.10)]
      "
      aria-label={`Invoice ${invoice.id} for ${invoice.clientName}`}
    >
      {/* ── MOBILE ── */}
      <div className="md:hidden p-6 grid grid-cols-2 gap-y-6">
        <div>
          <p className="font-bold text-[15px] text-[#0C0E16] dark:text-white">
            <span className="text-[#7E88C3]">#</span>{invoice.id}
          </p>
          <p className="text-[13px] text-[#888EB0] dark:text-[#DFE3FA] mt-2">
            Due {formatDate(invoice.paymentDue)}
          </p>
          <p className="font-bold text-[15px] text-[#0C0E16] dark:text-white mt-4">
            {formatCurrency(invoice.total)}
          </p>
        </div>
        <div className="flex flex-col items-end justify-between">
          <p className="text-[13px] text-[#858BB2] dark:text-[#DFE3FA]">
            {invoice.clientName}
          </p>
          <StatusBadge status={invoice.status} />
        </div>
      </div>

      {/* ── TABLET / DESKTOP ── */}
      <div className="
        hidden md:flex items-center
        gap-x-4 lg:gap-x-6
        px-6 py-5
      ">
        <p className="font-bold text-[15px] text-[#0C0E16] dark:text-white w-[90px] shrink-0">
          <span className="text-[#7E88C3]">#</span>{invoice.id}
        </p>
        <p className="text-[13px] text-[#888EB0] dark:text-[#DFE3FA] w-[110px] shrink-0">
          Due {formatDate(invoice.paymentDue)}
        </p>
        <p className="text-[13px] text-[#858BB2] dark:text-[#DFE3FA] flex-1">
          {invoice.clientName}
        </p>
        <p className="font-bold text-[15px] text-[#0C0E16] dark:text-white w-[120px] text-right shrink-0">
          {formatCurrency(invoice.total)}
        </p>
        <div className="w-[120px] flex justify-center shrink-0">
          <StatusBadge status={invoice.status} />
        </div>
        <svg width="7" height="10" viewBox="0 0 7 10" fill="none" className="shrink-0">
          <path d="M1 1l4 4-4 4" stroke="#7C5DFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </article>
  );
}