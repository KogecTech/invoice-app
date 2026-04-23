interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export default function FormInput({ error, className = '', ...props }: Props) {
  return (
    <input
      {...props}
      className={`
        w-full px-5 py-4
        bg-white dark:bg-[#1E2139]
        border rounded-md
        font-bold text-[15px]
        text-[#0C0E16] dark:text-white
        placeholder:text-[#0C0E16]/40 dark:placeholder:text-white/20
        outline-none
        relative z-10
        transition-colors duration-200
        cursor-pointer
        ${error
          ? 'border-[#EC5757]'
          : 'border-[#DFE3FA] dark:border-[#252945] focus:border-[#7C5DFA] dark:focus:border-[#7C5DFA]'
        }
        ${className}
      `}
    />
  );
}