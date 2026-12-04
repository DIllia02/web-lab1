import Section, { linkClass } from './Section';

const courses = [
  {
    name: 'Cisco Networking Academy',
    url: 'https://www.cisco.com/c/en/us/training-events/training-certifications/netacad.html',
    topic: 'Introduction to Cybersecurity',
  },
  {
    name: 'freeCodeCamp',
    url: 'https://www.freecodecamp.org',
    topic: 'Responsive Web Design',
  },
];

function Education() {
  return (
    <Section id="education" number="02" title="Освіта">
      {/* Запис: при наведенні з'являється світліше тло, а назва фарбується акцентом */}
      <article className="group rounded-lg px-4 py-3 transition-colors hover:bg-raised">
        <h3 className="mb-1 font-bold text-fg transition-colors group-hover:text-accent">
          Національний університет "Львівська політехніка"
        </h3>
        <p>Спеціальність: Кібербезпека, бакалавр</p>
        <p className="mt-1 font-mono text-[0.8125rem] text-fg-3">2025 — теперішній час</p>
      </article>

      <article className="group mt-1 rounded-lg px-4 py-3 transition-colors hover:bg-raised">
        <h3 className="mb-2 font-bold text-fg transition-colors group-hover:text-accent">
          Додаткові курси
        </h3>
        <ul className="list-disc space-y-1 pl-5 marker:text-fg-3">
          {courses.map((c) => (
            <li key={c.name}>
              <a href={c.url} className={linkClass}>
                {c.name}
              </a>{' '}
              — {c.topic}
            </li>
          ))}
        </ul>
      </article>
    </Section>
  );
}

export default Education;
