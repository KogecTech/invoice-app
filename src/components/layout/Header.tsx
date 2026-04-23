import { useTheme } from '../../context/useTheme';
import avatar from '../../assets/avatar.png';
import logo from '../../assets/logo.svg';

export default function Header() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="
      fixed z-50
      top-0 left-0 right-0
      h-[72px] w-full
      lg:top-0 lg:left-0 lg:right-auto lg:bottom-0
      lg:h-screen lg:w-[103px] lg:flex-col
      flex items-center justify-between
      bg-[#373B53] dark:bg-[#1E2139]
      lg:rounded-r-[20px]
      transition-colors duration-300
    ">
      {/* Logo */}
    <div className="
      relative overflow-hidden flex-shrink-0
      w-[72px] h-[72px] lg:w-[103px] lg:h-[103px]
      rounded-tr-[20px] rounded-br-[20px]
      cursor-pointer
    ">
    <img
      src={logo}
      alt="Invoice app logo"
      className="w-full h-full object-cover"
    />
    </div>

      {/* Right side on mobile / bottom on desktop */}
      <div className="
  flex items-center
  lg:flex-col lg:items-center lg:pb-6
">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="
            w-[72px] h-[72px] lg:w-[103px] lg:h-auto lg:py-8
            flex items-center justify-center
            hover:opacity-75 transition-opacity cursor-pointer
          "
        >
          {isDark ? (
            /* Sun — light mode icon */
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="5" fill="#7E88C3"/>
              <line x1="10" y1="1" x2="10" y2="3" stroke="#7E88C3" strokeWidth="2" strokeLinecap="round"/>
              <line x1="10" y1="17" x2="10" y2="19" stroke="#7E88C3" strokeWidth="2" strokeLinecap="round"/>
              <line x1="1" y1="10" x2="3" y2="10" stroke="#7E88C3" strokeWidth="2" strokeLinecap="round"/>
              <line x1="17" y1="10" x2="19" y2="10" stroke="#7E88C3" strokeWidth="2" strokeLinecap="round"/>
              <line x1="3.22" y1="3.22" x2="4.64" y2="4.64" stroke="#7E88C3" strokeWidth="2" strokeLinecap="round"/>
              <line x1="15.36" y1="15.36" x2="16.78" y2="16.78" stroke="#7E88C3" strokeWidth="2" strokeLinecap="round"/>
              <line x1="3.22" y1="16.78" x2="4.64" y2="15.36" stroke="#7E88C3" strokeWidth="2" strokeLinecap="round"/>
              <line x1="15.36" y1="4.64" x2="16.78" y2="3.22" stroke="#7E88C3" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          ) : (
            /* Moon */
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                fillRule="evenodd" clipRule="evenodd"
                d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"
                fill="#7E88C3"
              />
            </svg>
          )}
        </button>

        {/* Divider */}
        <div className="w-px h-[72px] bg-[#494E6E] lg:w-full lg:h-px" />

        {/* Avatar */}
        <button className="
          w-[72px] h-[72px] lg:w-[103px] lg:h-auto lg:py-6
          flex items-center justify-center cursor-pointer
        ">
          <img
            src={avatar}
            alt="User avatar"
            className="w-[32px] h-[32px] lg:w-[40px] lg:h-[40px] rounded-full object-cover"
          />
        </button>
      </div>
    </header>
  );
}