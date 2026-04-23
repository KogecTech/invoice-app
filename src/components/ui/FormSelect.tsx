interface Props extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
}

export default function FormSelect({ error, children, className = '', ...props }: Props) {
  return (
    <select
      {...props}
      className={`
        w-full px-5 py-4
        bg-white dark:bg-[#1E2139]
        border rounded-md
        font-bold text-[15px]
        text-[#0C0E16] dark:text-white
        outline-none cursor-pointer
        relative z-10
        transition-colors duration-200
        appearance-none
        bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='11' height='7' viewBox='0 0 11 7'%3E%3Cpath d='M1 1l4.5 4.5L10 1' stroke='%237C5DFA' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' fill='none'/%3E%3C/svg%3E")]
        bg-no-repeat bg-[right_20px_center]
        ${error
          ? 'border-[#EC5757]'
          : 'border-[#DFE3FA] dark:border-[#252945] focus:border-[#7C5DFA] dark:focus:border-[#7C5DFA]'
        }
        ${className}
      `}
    >
      {children}
    </select>
  );
}