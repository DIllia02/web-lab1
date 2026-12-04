import { useState, useEffect } from 'react';
import { LuMail, LuPhone } from 'react-icons/lu';
import { FaGithub } from 'react-icons/fa';
// Контакти: на широкому екрані — у бічній панелі під іменем, на телефоні — внизу сторінки
const contacts = [
  { icon: <LuMail />, label: 'Email', href: 'mailto:example@gmail.com', text: 'example@gmail.com' },
  { icon: <LuPhone />, label: 'Телефон', href: 'tel:+380XX XXX XX XX', text: '+380XX XXX XX XX' },
  { icon: <FaGithub />, label: 'GitHub', href: 'https://github.com/DIllia02', text: 'github.com/DIllia02' },
];

function Footer() {
  const [systemInfo, setSystemInfo] = useState(null);

  useEffect(() => {
    const info = {
      "Браузер:": navigator.userAgent,
      "Платформа:": navigator.platform,
      "Розмір екрану:": `${window.screen.width}x${window.screen.height}`,
      "Час:": new Date().toLocaleString('uk-UA'),
    };

    localStorage.setItem('systemInfo', JSON.stringify(info));

    const stored = localStorage.getItem('systemInfo');

      setSystemInfo(JSON.parse(stored));
    
  }, []);

  return (
    <footer
      id="contacts"
      className="scroll-mt-16 pb-16 lg:col-start-2 lg:row-start-3 lg:grid lg:grid-cols-2 lg:items-start lg:gap-4 lg:pt-8"
    >
      {/* Заголовок прихований візуально, але його бачать читалки екрана */}
      <h2 className="sr-only">Контакти</h2>
      <address className="flex flex-col gap-2 rounded-lg bg-raised p-4 font-mono text-[0.8125rem] not-italic">
        {contacts.map((c) => (
          <p key={c.label} className="flex items-center gap-2 wrap-anywhere">
            <span aria-hidden="true" className="shrink-0 text-base text-accent">
              {c.icon}
            </span>
  
            <span className="sr-only">{c.label}: </span>
            <a href={c.href} className="text-fg-2 transition-colors hover:text-fg">
              {c.text}
            </a>
          </p>
        ))}
      </address>

      {systemInfo && (
        <div className="mt-4 lg:mt-0 rounded-lg bg-raised p-4 font-mono text-[0.8125rem]">
          <h3 className="mb-3 tracking-[0.04em] text-fg uppercase">Інформація про систему</h3>
          <dl className ="flex flex-col gap-2">
            {Object.entries(systemInfo).map(([key, value]) => (
              <div key={key} className="">
                <dt className="text-fg-3">{key}</dt>
                <dd className="text-fg-2">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

    </footer>
  );
}

export default Footer;
