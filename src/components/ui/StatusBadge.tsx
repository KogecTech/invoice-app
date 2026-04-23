import type { InvoiceStatus } from '../../types/invoice';

interface Props {
  status: InvoiceStatus;
}

export default function StatusBadge({ status }: Props) {
  const styles = {
    paid: {
      bg: 'bg-[#33D69F]/10',
      dot: 'bg-[#33D69F]',
      text: 'text-[#33D69F]',
    },
    pending: {
      bg: 'bg-[#FF8F00]/10',
      dot: 'bg-[#FF8F00]',
      text: 'text-[#FF8F00]',
    },
    draft: {
      bg: 'bg-[#373B53]/10 dark:bg-[#DFE3FA]/10',
      dot: 'bg-[#373B53] dark:bg-[#DFE3FA]',
      text: 'text-[#373B53] dark:text-[#DFE3FA]',
    },
  };

  const s = styles[status];
  const label = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <div className={`
      inline-flex items-center gap-2
      px-4 py-2 rounded-md
      font-bold text-[13px]
      ${s.bg} ${s.text}
      min-w-[104px] justify-center
    `}>
      <span className={`w-2 h-2 rounded-full ${s.dot}`} />
      {label}
    </div>
  );
}