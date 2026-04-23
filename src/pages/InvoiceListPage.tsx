import { useInvoices } from '../context/useInvoices';
import InvoiceCard from '../components/invoice/InvoiceCard';
import FilterDropdown from '../components/invoice/FilterDropdown';
import EmptyState from '../components/invoice/EmptyState';

interface Props {
  onNewInvoice: () => void;
}

export default function InvoiceListPage({ onNewInvoice }: Props) {
  const { filteredInvoices } = useInvoices();
  const count = filteredInvoices.length;

  return (
    <div className="
      min-h-screen
      px-6 py-9
      sm:px-12 sm:py-14
      lg:px-0 lg:py-18
      w-full max-w-182.5 lg:mx-auto
    ">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 md:mb-12">
        <div>
          <h1 className="
            font-bold tracking-[-1px]
            text-[20px] leading-none
            md:text-[32px] md:leading-8.25
            text-[#0C0E16] dark:text-white
          ">
            Invoices
          </h1>
          <p className="text-[12px] md:text-[14px] text-[#888EB0] dark:text-[#DFE3FA] mt-1">
            <span className="md:hidden">
              {count === 0 ? 'No invoices' : `${count} invoice${count !== 1 ? 's' : ''}`}
            </span>
            <span className="hidden md:inline">
              {count === 0 ? 'No invoices' : `There are ${count} total invoices`}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-4.5 md:gap-10">
          <FilterDropdown />
          <button
            onClick={onNewInvoice}
            className="
              flex items-center gap-2 md:gap-4
              bg-[#7C5DFA] hover:bg-[#9277FF]
              text-white font-bold text-[15px]
              rounded-full pl-1.5 pr-3.75 py-1.5
              transition-colors duration-200 cursor-pointer
              whitespace-nowrap
            "
          >
            <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0">
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <path d="M6.313 1.412v3.9h3.9v1.376h-3.9v3.9H4.937v-3.9h-3.9V5.312h3.9v-3.9h1.376z" fill="#7C5DFA"/>
              </svg>
            </span>
            <span className="md:hidden">New</span>
            <span className="hidden md:inline">New Invoice</span>
          </button>
        </div>
      </div>

      {filteredInvoices.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="flex flex-col gap-[16px]">
          {filteredInvoices.map(invoice => (
            <InvoiceCard key={invoice.id} invoice={invoice} />
          ))}
        </div>
      )}
    </div>
  );
}