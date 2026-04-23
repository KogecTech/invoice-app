interface Props {
  label: string;
  error?: string;
  children: React.ReactNode;
}

export default function FormField({ label, error, children }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <label className={`
          text-[13px] font-medium
          ${error
            ? 'text-[#EC5757]'
            : 'text-[#7E88C3] dark:text-[#DFE3FA]'
          }
        `}>
          {label}
        </label>
        {error && (
          <span className="text-[10px] text-[#EC5757] font-semibold">
            {error}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}