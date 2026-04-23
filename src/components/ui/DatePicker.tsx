import { useState, useRef, useEffect } from 'react';

interface Props {
  value: string; // ISO format "2021-08-21"
  onChange: (value: string) => void;
  disabled?: boolean;
  error?: boolean;
}

const MONTHS = [
  'Jan','Feb','Mar','Apr','May','Jun',
  'Jul','Aug','Sep','Oct','Nov','Dec'
];

const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

export default function DatePicker({ value, onChange, disabled, error }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Parse current value
  const selected = value ? new Date(value + 'T00:00:00') : new Date();
  const [viewYear, setViewYear] = useState(selected.getFullYear());
  const [viewMonth, setViewMonth] = useState(selected.getMonth());

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Format display value "21 Aug 2021"
  function formatDisplay(iso: string): string {
    if (!iso) return '';
    const d = new Date(iso + 'T00:00:00');
    return `${String(d.getDate()).padStart(2,'0')} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  }

  // Get days in month grid
  function getDaysInMonth(year: number, month: number) {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);
    return days;
  }

  function handleDayClick(day: number) {
    const month = String(viewMonth + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    onChange(`${viewYear}-${month}-${d}`);
    setIsOpen(false);
  }

  function prevMonth() {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  }

  function nextMonth() {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  }

  const days = getDaysInMonth(viewYear, viewMonth);
  const selectedDate = value ? new Date(value + 'T00:00:00') : null;

  return (
    <div ref={ref} className="relative">
      {/* Input trigger */}
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(prev => !prev)}
        className={`
          w-full px-5 py-4
          bg-white dark:bg-[#1E2139]
          border rounded-md
          font-bold text-[15px] text-left
          text-[#0C0E16] dark:text-white
          outline-none
          transition-colors duration-200
          flex items-center justify-between
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
          ${error
            ? 'border-[#EC5757]'
            : isOpen
              ? 'border-[#7C5DFA]'
              : 'border-[#DFE3FA] dark:border-[#252945]'
          }
        `}
      >
        <span>{formatDisplay(value)}</span>
        {/* Calendar icon */}
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#7C5DFA]">
          <path
            d="M14 2H13V1a1 1 0 00-2 0v1H5V1a1 1 0 00-2 0v1H2a2 2 0 00-2 2v11a2 2 0 002 2h12a2 2 0 002-2V4a2 2 0 00-2-2zm0 13H2V7h12v8zm0-10H2V4h1v1a1 1 0 002 0V4h6v1a1 1 0 002 0V4h1v1z"
            fill="currentColor"
          />
        </svg>
      </button>

      {/* Calendar dropdown */}
      {isOpen && (
        <div className="
          absolute top-[calc(100%+8px)] left-0
          z-50
          bg-white dark:bg-[#252945]
          rounded-lg
          shadow-[0px_10px_20px_rgba(72,84,159,0.25)]
          p-6
          w-[280px]
        ">
          {/* Month/Year navigation */}
          <div className="flex items-center justify-between mb-6">
            <button
              type="button"
              onClick={prevMonth}
              className="text-[#7C5DFA] hover:opacity-75 transition-opacity p-1"
              aria-label="Previous month"
            >
              <svg width="7" height="10" viewBox="0 0 7 10" fill="none">
                <path d="M6 1L2 5l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <p className="font-bold text-[15px] text-[#0C0E16] dark:text-white">
              {MONTHS[viewMonth]} {viewYear}
            </p>
            <button
              type="button"
              onClick={nextMonth}
              className="text-[#7C5DFA] hover:opacity-75 transition-opacity p-1"
              aria-label="Next month"
            >
              <svg width="7" height="10" viewBox="0 0 7 10" fill="none">
                <path d="M1 1l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 mb-2">
            {DAYS.map(d => (
              <p key={d} className="text-center text-[11px] font-bold text-[#7E88C3] dark:text-[#DFE3FA] py-1">
                {d[0]}
              </p>
            ))}
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7 gap-y-1">
            {days.map((day, i) => {
              if (!day) return <span key={`empty-${i}`} />;
              const isSelected =
                selectedDate &&
                selectedDate.getDate() === day &&
                selectedDate.getMonth() === viewMonth &&
                selectedDate.getFullYear() === viewYear;

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => handleDayClick(day)}
                  className={`
                    w-full aspect-square flex items-center justify-center
                    rounded-full text-[13px] font-bold
                    transition-colors duration-150
                    ${isSelected
                      ? 'bg-[#7C5DFA] text-white'
                      : 'text-[#0C0E16] dark:text-white hover:text-[#7C5DFA] dark:hover:text-[#7C5DFA]'
                    }
                  `}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}