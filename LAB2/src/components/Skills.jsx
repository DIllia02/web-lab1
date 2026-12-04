import Section from './Section';

const technical = [
  'Основи мереж (TCP/IP, DNS, HTTP)',
  'Linux (командний рядок)',
  'Python (базовий рівень)',
  'HTML, Git',
  'Wireshark, Nmap (початковий рівень)',
];

const languages = ['Українська — рідна', 'Англійська — B1'];

// Група навичок: підпис + список-«теги»
function SkillGroup({ title, items, tagClass, className }) {
  return (
    <div className={className}>
      <h3 className="mb-4 font-mono text-[0.8125rem] font-normal tracking-[0.04em] text-fg-3 uppercase">
        {title}
      </h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((s) => (
          <li key={s} className={`rounded px-3 py-1 font-mono text-[0.8125rem] ${tagClass}`}>
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Skills() {
  return (
    <Section id="skills" number="04" title="Навички">
      <div className="flex flex-wrap gap-x-16 gap-y-8 px-4 pt-2 pb-4">
        <SkillGroup
          title="Технічні"
          items={technical}
          tagClass="bg-accent/12 text-accent"
          className="flex-[2_1_320px]"
        />
        <SkillGroup
          title="Мови"
          items={languages}
          tagClass="bg-raised text-fg-2"
          className="flex-[1_1_180px]"
        />
      </div>
    </Section>
  );
}

export default Skills;
