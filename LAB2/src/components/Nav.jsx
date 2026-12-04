const links = [
  { href: '#about', label: 'Про себе' },
  { href: '#education', label: 'Освіта' },
  { href: '#experience', label: 'Досвід' },
  { href: '#skills', label: 'Навички' },
  {href: '#reviews', label: 'Відгуки'},
  { href: '#contacts', label: 'Контакти' },
];

function Nav() {
  return (
    // На телефоні — липка горизонтальна стрічка; на широкому екрані — липке меню в бічній панелі
    <nav className="sticky top-0 z-20 -mx-5 mt-2 bg-bg/90 px-5 backdrop-blur-[5px] lg:top-16 lg:col-start-1 lg:row-span-2 lg:row-start-2 lg:mx-0 lg:mt-0 lg:self-start lg:bg-transparent lg:p-8 lg:backdrop-blur-none print:hidden">
      <ul className="flex gap-2 overflow-x-auto py-3 scrollbar-none lg:flex-col lg:gap-1 lg:overflow-visible lg:py-0">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="group flex items-center gap-3 rounded-[10px] bg-raised px-3 py-2 font-mono text-[0.8125rem] tracking-[0.04em] whitespace-nowrap text-fg-2 uppercase transition-colors hover:bg-accent/12 hover:text-accent focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-fg lg:px-3.5 lg:py-2.5 lg:hover:text-fg"
            >
              {/* Рисочка, що подовжується й фарбується при наведенні (лише на широкому екрані) */}
              <span
                aria-hidden="true"
                className="hidden h-0.5 w-4 bg-fg-3 transition-all group-hover:w-8 group-hover:bg-accent lg:block"
              />
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
