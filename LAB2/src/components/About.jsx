import Section from './Section';

function About() {
  return (
    <Section id="about" number="01" title="Про себе">
      <p className="max-w-[34em] px-4 pt-2 pb-3 text-lg leading-relaxed text-fg lg:text-xl">
        Студент 2 курсу, цікавлюся{' '}
        <span className="rounded-sm bg-accent/15 px-1 text-accent">кібербезпекою</span> та
        веброзробкою. Самостійно вивчаю основи етичного хакінгу, регулярно
        проходжу задачі на навчальних платформах. Шукаю стажування, щоб
        здобути практичний досвід.
      </p>
    </Section>
  );
}

export default About;
