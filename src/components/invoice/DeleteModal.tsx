interface Props {
  invoiceId: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteModal({ invoiceId, onConfirm, onCancel }: Props) {
  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/50"
        onClick={onCancel}
      />

      {/* Modal */}
      <div className="
        fixed z-50
        top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
        w-[calc(100%-48px)] max-w-[480px]
        bg-white dark:bg-[#1E2139]
        rounded-lg p-8 md:p-12
        shadow-xl
      "
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-title"
      >
        <h2
          id="delete-title"
          className="font-bold text-[24px] text-[#0C0E16] dark:text-white mb-3"
        >
          Confirm Deletion
        </h2>
        <p className="text-[13px] text-[#888EB0] leading-[22px] mb-8">
          Are you sure you want to delete invoice #{invoiceId}? This action
          cannot be undone.
        </p>
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={onCancel}
            className="
              px-6 py-4 rounded-full
              bg-[#F9FAFE] dark:bg-[#252945]
              text-[#7E88C3] dark:text-[#DFE3FA]
              font-bold text-[15px]
              hover:bg-[#DFE3FA] dark:hover:bg-[#DFE3FA]
              hover:text-[#7E88C3]
              transition-colors duration-200
            "
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="
              px-6 py-4 rounded-full
              bg-[#EC5757] hover:bg-[#FF9797]
              text-white font-bold text-[15px]
              transition-colors duration-200
            "
          >
            Delete
          </button>
        </div>
      </div>
    </>
  );
}