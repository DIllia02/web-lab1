import Section, { linkClass } from './Section';

function Experience() {
  return (
    <Section id="experience" number="03" title="Досвід">
      <article className="group rounded-lg px-4 py-3 transition-colors hover:bg-raised">
        <h3 className="mb-2 font-bold text-fg transition-colors group-hover:text-accent">
          Навчальні та особисті проєкти
        </h3>
        <ul className="list-disc space-y-1 pl-5 marker:text-fg-3">
          <li>Налаштував домашню лабораторію у VirtualBox (Kali Linux і Ubuntu Server)</li>
          <li>
            Пройшов понад 20 кімнат на{' '}
            <a href="https://tryhackme.com" className={linkClass}>
              TryHackMe
            </a>
          </li>
          <li>Написав простий скрипт на Python для перевірки надійності паролів</li>
          <li>Зробив особисту сторінку-портфоліо на HTML</li>
        </ul>
      </article>
    </Section>
  );
}

export default Experience;
