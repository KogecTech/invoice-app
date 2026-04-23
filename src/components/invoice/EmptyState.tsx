import illustration from '../../assets/illustration.png';

export default function EmptyState() {
  return (
    <div className="
      flex flex-col items-center justify-center
      min-h-[60vh] text-center px-6
    ">
      <img
        src={illustration}
        alt="No invoices illustration"
        className="w-[214px] md:w-[242px] mb-10 md:mb-16"
      />
      <h2 className="font-bold text-[24px] text-[#0C0E16] dark:text-white mb-5">
        There is nothing here
      </h2>
      <p className="text-[13px] text-[#888EB0] leading-[22px] max-w-[220px]">
        Create an invoice by clicking the{' '}
        <strong className="text-[#0C0E16] dark:text-white font-bold">
          New Invoice
        </strong>{' '}
        button and get started
      </p>
    </div>
  );
}