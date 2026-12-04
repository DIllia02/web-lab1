import { LuSun, LuMoon } from 'react-icons/lu';
function Header({ theme, onToggleTheme }) {
  return (
    <header className="mt-5 flex flex-col items-start gap-8 rounded-2xl border border-line bg-inset px-5 py-8 lg:col-start-1 lg:row-start-1 lg:mt-0 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-8 lg:pt-32 lg:pb-0 print:border-0 print:p-0">
      {/* Аватар з ініціалами */}
      <div
        aria-hidden="true"
        className="grid size-18 shrink-0 place-items-center rounded-full bg-accent font-mono text-xl font-bold text-bg"
      >
        ДІ
      </div>

      {/* Текст */}
      <div>
        <h1 className="text-[2rem] leading-[1.1] font-bold tracking-[-0.02em] text-fg lg:text-[2rem]">
          Дімбровський Ілля Андрійович
        </h1>
        <p className="mt-4 text-base leading-snug lg:text-xl">
          Junior-спеціаліст з кібербезпеки (студент)
        </p>
      </div>
      {/* Перемикач теми */}
      <button
        type="button"
        role="switch"
        aria-checked={theme === 'dark'}
        aria-label="Перемикач теми"
        onClick={onToggleTheme}
        className="flex items-center gap-3 font-mono text-[0.8125rem] tracking-[0.04em] text-fg-2 uppercase transition-colors hover:text-fg print:hidden"
      >
        <span className="relative h-7 w-12 rounded-full border border-line bg-raised">
          <span
            className={`absolute top-0.5 left-0.5 grid size-5.5 place-items-center rounded-full bg-accent text-bg transition-transform ${
              theme === 'dark' ? 'translate-x-5' : 'translate-x-0'
            }`}
          >
            {theme === 'dark' ? <LuMoon /> : <LuSun />}
          </span>
        </span>
      </button>
    </header>
  );
}

export default Header;
