// Спільна «рамка» для розділів: контур + заголовок-плашка з номером.
// Використовується в About, Education, Experience, Skills.

// Спільний стиль посилань у тексті
export const linkClass =
  'text-fg underline decoration-fg-3 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent';

function Section({ id, number, title, children }) {
  return (
    <section
      id={id}
      className="mb-4 scroll-mt-16 rounded-2xl border border-line p-2 transition-colors last:mb-0 hover:border-line-hover lg:mb-8 print:break-inside-avoid"
    >
      <h2 className="mb-2 flex items-baseline gap-4 rounded-lg bg-raised px-4 py-3 text-xl leading-tight font-bold text-fg">
        <span className="font-mono text-[0.8125rem] font-normal text-accent">{number}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default Section;
