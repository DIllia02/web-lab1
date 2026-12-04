import { useState, useEffect } from "react";

const DELAY_MS = 6000;
const FORM_ENDPOINT = "https://formspree.io/f/mrpqnbnr"

const labelClass = 'flex flex-col gap-1 font-mono text-[0.8125rem] text-fg-3'
const inputClass = 'rounded-lg border border-line bg-raised px-3 py-2 font-sans text-base text-fg focus:border-accent focus:outline-none';

function ContactForm() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (sessionStorage.getItem('contactFormClosed')) return;

        const timerId = setTimeout(() => setIsOpen(true), DELAY_MS)
        return () => clearTimeout(timerId)

    }, []);

    function close() {
        setIsOpen(false)
        sessionStorage.setItem('contactFormClosed', 'yes')
    }

    function handleSubmit(){
        sessionStorage.setItem('contactFormClosed', 'yes')
    }

    if (!isOpen) return null;

     return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-5">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        className="w-full max-w-md rounded-2xl border border-line bg-inset p-6"
      >
        <h2 id="contact-title" className="mb-1 text-xl font-bold text-fg">
          Зв'яжіться зі мною
        </h2>
        <p className="mb-5 text-fg-2">З радістю прийму ваші пропозиції</p>

        <form action={FORM_ENDPOINT} method="POST" onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label htmlFor="contact-name" className={labelClass}>
            Ім'я
            <input id="contact-name" name="name" type="text" required className={inputClass} />
          </label>

          <label htmlFor="contact-phone" className={labelClass}>
            Телефон
            <input id="sub-phone" name="phone" type="tel" className={inputClass} />
          </label> 

          <label htmlFor="contact-email" className={labelClass}>
            Email
            <input id="contact-email" name="email" type="email" required className={inputClass} />
          </label>

          <label htmlFor="contact-message" className={labelClass}>
            Повідомлення
            <textarea id="contact-message" name="message" rows={4} className={inputClass} required="true" />
          </label>

          <div className="mt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={close}
              className="rounded-[10px] bg-raised px-4 py-2 font-mono text-[0.8125rem] text-fg-2 transition-colors hover:text-fg"
            >
              Закрити
            </button>
            <button
              type="submit"
              className="rounded-[10px] bg-accent px-4 py-2 font-mono text-[0.8125rem] font-bold text-bg transition-opacity hover:opacity-90"
            >
              Відправити
            </button>
          </div>
        </form>
      </div>
    </div>
    )
}

export default ContactForm;