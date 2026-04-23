import { useState } from 'react';
import type { InvoiceStatus } from '../../types/invoice';
import { useInvoices } from '../../context/useInvoices';

const OPTIONS: { value: InvoiceStatus | 'all'; label: string }[] = [
  { value: 'all',     label: 'All' },
  { value: 'draft',   label: 'Draft' },
  { value: 'pending', label: 'Pending' },
  { value: 'paid',    label: 'Paid' },
];

export default function FilterDropdown() {
  const { filter, setFilter } = useInvoices();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(prev => !prev)}
        className="flex items-center gap-3 font-bold text-[15px] text-[#0C0E16] dark:text-white"
        aria-expanded={isOpen}
      >
        <span className="md:hidden">Filter</span>
        <span className="hidden md:inline">Filter by status</span>
        <svg
          width="11" height="7" viewBox="0 0 11 7" fill="none"
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        >
          <path d="M1 1l4.5 4.5L10 1" stroke="#7C5DFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="
            absolute top-[calc(100%+16px)] left-1/2 -translate-x-1/2
            z-20 w-[192px]
            bg-white dark:bg-[#252945]
            rounded-lg
            shadow-[0px_10px_20px_rgba(72,84,159,0.25)]
            py-6 px-6
            flex flex-col gap-4
          ">
            {OPTIONS.map(opt => (
              <label
                key={opt.value}
                className="flex items-center gap-4 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={filter === opt.value}
                  onChange={() => { setFilter(opt.value); setIsOpen(false); }}
                  className="hidden"
                />
                <div className={`
                  w-4 h-4 rounded-sm flex items-center justify-center
                  transition-colors duration-150 flex-shrink-0
                  ${filter === opt.value
                    ? 'bg-[#7C5DFA]'
                    : 'bg-[#DFE3FA] dark:bg-[#1E2139] group-hover:bg-[#7C5DFA]/30'
                  }
                `}>
                  {filter === opt.value && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
                <span className="font-bold text-[13px] text-[#0C0E16] dark:text-white">
                  {opt.label}
                </span>
              </label>
            ))}
          </div>
        </>
      )}
    </div>
  );
}