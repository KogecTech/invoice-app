import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useInvoices } from '../context/useInvoices';
import StatusBadge from '../components/ui/StatusBadge';
import DeleteModal from '../components/invoice/DeleteModal';
import { formatCurrency } from '../utils/formatCurrency';
import { formatDate } from '../utils/formatDate';

interface Props {
  onEdit: (id: string) => void;
}

export default function InvoiceDetailPage({ onEdit }: Props) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getInvoice, deleteInvoice, markAsPaid } = useInvoices();
  const [showDelete, setShowDelete] = useState(false);

  const invoice = getInvoice(id ?? '');

  if (!invoice) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-[#888EB0]">Invoice not found.</p>
      </div>
    );
  }

  function handleDelete() {
    deleteInvoice(invoice!.id);
    navigate('/');
  }

  return (
    <div className="
      min-h-screen pb-[120px] md:pb-0
      px-6 py-8
      md:px-12 md:py-[56px]
      lg:px-0 lg:py-[72px]
      max-w-[730px] lg:mx-auto
    ">
      {/* Go back */}
      <button
        onClick={() => navigate('/')}
        className="
          flex items-center gap-[23px]
          font-bold text-[15px] tracking-[-0.25px]
          text-[#0C0E16] dark:text-white
          hover:text-[#888EB0] dark:hover:text-[#888EB0]
          transition-colors duration-200
          mb-[32px] md:mb-[31px]
          cursor-pointer
        "
      >
        <svg width="7" height="10" viewBox="0 0 7 10" fill="none">
          <path d="M6 1L2 5l4 4" stroke="#7C5DFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Go back
      </button>

      {/* Mobile status bar — status left, badge right */}
<div className="
  md:hidden
  flex items-center justify-between
  bg-white dark:bg-[#1E2139]
  rounded-lg px-[24px] py-[24px]
  shadow-[0px_10px_10px_-10px_rgba(72,84,159,0.10)]
  mb-[16px]
">
  <span className="text-[13px] text-[#858BB2] dark:text-[#DFE3FA]">Status</span>
  <StatusBadge status={invoice.status} />
</div>

{/* Desktop status bar — status + badge left, buttons right */}
<div className="
  hidden md:flex items-center justify-between
  bg-white dark:bg-[#1E2139]
  rounded-lg px-[32px] py-[24px]
  shadow-[0px_10px_10px_-10px_rgba(72,84,159,0.10)]
  mb-[24px]
">
  <div className="flex items-center gap-[20px]">
    <span className="text-[13px] text-[#858BB2] dark:text-[#DFE3FA]">Status</span>
    <StatusBadge status={invoice.status} />
  </div>
  <div className="flex items-center gap-[8px]">
    <button
      onClick={() => onEdit(invoice.id)}
      className="px-[24px] py-[17px] rounded-full bg-[#F9FAFE] dark:bg-[#252945] text-[#7E88C3] dark:text-[#DFE3FA] font-bold text-[15px] hover:bg-[#DFE3FA] transition-colors cursor-pointer"
    >
      Edit
    </button>
    <button
      onClick={() => setShowDelete(true)}
      className="px-[24px] py-[17px] rounded-full bg-[#EC5757] hover:bg-[#FF9797] text-white font-bold text-[15px] transition-colors cursor-pointer"
    >
      Delete
    </button>
    {invoice.status !== 'paid' && (
      <button
        onClick={() => markAsPaid(invoice.id)}
        className="px-[24px] py-[17px] rounded-full bg-[#7C5DFA] hover:bg-[#9277FF] text-white font-bold text-[15px] transition-colors cursor-pointer"
      >
        Mark as Paid
      </button>
    )}
  </div>
</div>

      {/* Main invoice card */}
      <div className="
        bg-white dark:bg-[#1E2139]
        rounded-lg p-[24px] md:p-[48px]
        shadow-[0px_10px_10px_-10px_rgba(72,84,159,0.10)]
      ">
        {/* Top: ID + sender address */}
        <div className="flex flex-col md:flex-row md:justify-between mb-[31px] md:mb-[21px]">
          <div>
            <p className="font-bold text-[15px] tracking-[-0.25px] text-[#0C0E16] dark:text-white">
              <span className="text-[#7E88C3]">#</span>{invoice.id}
            </p>
            <p className="text-[13px] text-[#7E88C3] dark:text-[#DFE3FA] mt-[4px]">
              {invoice.description}
            </p>
          </div>
          <div className="
            text-[13px] text-[#7E88C3] dark:text-[#DFE3FA]
            leading-[18px] mt-[30px] md:mt-0 md:text-right
          ">
            <p>{invoice.senderAddress.street}</p>
            <p>{invoice.senderAddress.city}</p>
            <p>{invoice.senderAddress.postCode}</p>
            <p>{invoice.senderAddress.country}</p>
          </div>
        </div>

        {/* Middle: dates + bill to + sent to */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-[40px] gap-y-[32px] mb-[38px] md:mb-[45px]">
          <div className="flex flex-col gap-[32px]">
            <div>
              <p className="text-[13px] text-[#7E88C3] dark:text-[#DFE3FA] mb-[12px]">Invoice Date</p>
              <p className="font-bold text-[15px] text-[#0C0E16] dark:text-white">
                {formatDate(invoice.createdAt)}
              </p>
            </div>
            <div>
              <p className="text-[13px] text-[#7E88C3] dark:text-[#DFE3FA] mb-[12px]">Payment Due</p>
              <p className="font-bold text-[15px] text-[#0C0E16] dark:text-white">
                {formatDate(invoice.paymentDue)}
              </p>
            </div>
          </div>

          <div>
            <p className="text-[13px] text-[#7E88C3] dark:text-[#DFE3FA] mb-[12px]">Bill To</p>
            <p className="font-bold text-[15px] text-[#0C0E16] dark:text-white mb-[8px]">
              {invoice.clientName}
            </p>
            <div className="text-[13px] text-[#7E88C3] dark:text-[#DFE3FA] leading-[18px]">
              <p>{invoice.clientAddress.street}</p>
              <p>{invoice.clientAddress.city}</p>
              <p>{invoice.clientAddress.postCode}</p>
              <p>{invoice.clientAddress.country}</p>
            </div>
          </div>

          <div className="col-span-2 md:col-span-1">
            <p className="text-[13px] text-[#7E88C3] dark:text-[#DFE3FA] mb-[12px]">Sent to</p>
            <p className="font-bold text-[15px] text-[#0C0E16] dark:text-white break-all">
              {invoice.clientEmail}
            </p>
          </div>
        </div>

        {/* Items table */}
        <div className="bg-[#F9FAFE] dark:bg-[#252945] rounded-lg overflow-hidden">
          {/* Table header desktop */}
          <div className="hidden md:grid grid-cols-[1fr_64px_96px_96px] gap-4 px-[32px] pt-[32px] pb-[16px]">
            <p className="text-[13px] text-[#7E88C3] dark:text-[#DFE3FA]">Item Name</p>
            <p className="text-[13px] text-[#7E88C3] dark:text-[#DFE3FA] text-center">QTY.</p>
            <p className="text-[13px] text-[#7E88C3] dark:text-[#DFE3FA] text-right">Price</p>
            <p className="text-[13px] text-[#7E88C3] dark:text-[#DFE3FA] text-right">Total</p>
          </div>

          {/* Items */}
          <div className="px-[24px] md:px-[32px] pt-[24px] md:pt-0 pb-[24px] md:pb-[32px] flex flex-col gap-[24px]">
            {invoice.items.map(item => (
              <div key={item.id} className="flex items-center justify-between md:grid md:grid-cols-[1fr_64px_96px_96px] md:gap-4">
                <div>
                  <p className="font-bold text-[15px] text-[#0C0E16] dark:text-white">
                    {item.name}
                  </p>
                  <p className="md:hidden text-[13px] font-bold text-[#7E88C3] dark:text-[#888EB0] mt-[8px]">
                    {item.quantity} x {formatCurrency(item.price)}
                  </p>
                </div>
                <p className="hidden md:block text-[15px] font-bold text-[#7E88C3] dark:text-[#DFE3FA] text-center">
                  {item.quantity}
                </p>
                <p className="hidden md:block text-[15px] font-bold text-[#7E88C3] dark:text-[#DFE3FA] text-right">
                  {formatCurrency(item.price)}
                </p>
                <p className="font-bold text-[15px] text-[#0C0E16] dark:text-white text-right">
                  {formatCurrency(item.total)}
                </p>
              </div>
            ))}
          </div>

          {/* Grand total */}
          <div className="
            bg-[#373B53] dark:bg-[#0C0E16]
            rounded-b-lg
            px-[24px] md:px-[32px] py-[24px] md:py-[27px]
            flex items-center justify-between
          ">
            <p className="text-[13px] text-white">Amount Due</p>
            <p className="font-bold text-[20px] md:text-[24px] text-white">
              {formatCurrency(invoice.total)}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile bottom bar */}
      <div className="
        mt-[24px]
        md:hidden
        fixed bottom-0 left-0 right-0
        bg-white dark:bg-[#1E2139]
        px-[24px] py-[22px]
        flex items-center justify-between
        shadow-[0px_-10px_10px_-10px_rgba(72,84,159,0.10)]
      ">
        <button
          onClick={() => onEdit(invoice.id)}
          className="
            px-[18px] py-[17px] rounded-full
            bg-[#F9FAFE] dark:bg-[#252945]
            text-[#7E88C3] dark:text-[#DFE3FA]
            font-bold text-[15px]
            hover:bg-[#DFE3FA]
            transition-colors cursor-pointer
          "
        >
          Edit
        </button>
        <button
          onClick={() => setShowDelete(true)}
          className="
            px-[18px] py-[17px] rounded-full
            bg-[#EC5757] hover:bg-[#FF9797]
            text-white font-bold text-[15px]
            transition-colors cursor-pointer
          "
        >
          Delete
        </button>
        {invoice.status !== 'paid' && (
          <button
            onClick={() => markAsPaid(invoice.id)}
            className="
              px-[18px] py-[17px] rounded-full
              bg-[#7C5DFA] hover:bg-[#9277FF]
              text-white font-bold text-[15px]
              transition-colors cursor-pointer
            "
          >
            Mark as Paid
          </button>
        )}
      </div>

      {showDelete && (
        <DeleteModal
          invoiceId={invoice.id}
          onConfirm={handleDelete}
          onCancel={() => setShowDelete(false)}
        />
      )}
    </div>
  );
}