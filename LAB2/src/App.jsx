import { useState, useEffect } from "react";
import Header from './components/Header'
import Nav from './components/Nav'
import About from './components/About'
import Education from './components/Education'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Footer from './components/Footer'
import ContactForm from './components/ContactForm'
import Reviews from './components/Reviews'

/*
  Розкладка (Grid):
  - на широкому екрані (lg): ліва колонка — шапка, контакти, меню; права — розділи;
  - на телефоні: одна колонка — шапка → меню → розділи → контакти.
*/
function App() {
  const [theme, setTheme] = useState('light');
  
  useEffect(() => {
    const hours = new Date().getHours();
    const isNight = hours >= 21 || hours < 7;
    setTheme(isNight ? 'dark' : 'light');
  }, []);

  useEffect(() => {
    document.body.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  function toggleTheme() {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  }
  return (
    <div className="min-h-screen bg-bg font-sans text-fg-2">
      <div className="mx-auto grid max-w-280 grid-cols-[minmax(0,1fr)] px-5 lg:grid-cols-[320px_minmax(0,1fr)] lg:grid-rows-[auto_1fr_auto] lg:gap-x-16 lg:px-16">
        {/* Підкладка бічної панелі: займає всю ліву колонку, лежить під шапкою, контактами й меню */}
        <div
          aria-hidden="true"
          className="hidden rounded-2xl border border-line bg-inset lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:mt-24 lg:mb-16 lg:block print:hidden"
        />
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <Nav />
        <main className="pt-4 pb-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-24 lg:pb-0">
          <About />
          <Education />
          <Experience />
          <Skills />
          <Reviews />
        </main>
        <Footer />
      </div>
      <ContactForm />
    </div>
  )
}

export default App
