const SystemInfo = document.getElementById('system-info');

function saveSystemInfo() {

  const info = {
    "Браузер:": navigator.userAgent,
    "Платформа:": navigator.platform,
    "Розмір екрану:": `${window.screen.width}x${window.screen.height}`,
    "Час:": new Date().toLocaleString('uk-UA'),
  };

  for (const [key, value] of Object.entries(info)) {
    localStorage.setItem(key, value);
  };
}

function showLocalStorage() {
    SystemInfo.replaceChildren();

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      const value = localStorage.getItem(key);

      const dt = document.createElement('dt');
      dt.textContent = key;

      const dd = document.createElement('dd');
      dd.textContent = value;

      SystemInfo.append(dt, dd);
    }
}


saveSystemInfo();
showLocalStorage();

const VARIANT = 9;
const REVIEWS_URL = `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`;

const ReviewsStatus = document.getElementById('reviews-status');
const ReviewsList = document.getElementById('reviews-list');

function renderReviews(reviews) {
    const article = document.createElement('article');

    const title = document.createElement('h3');
    title.className = 'capitalize';
    title.textContent = reviews.name;

    const state = document.createElement('p');
    state.textContent = reviews.body;

    const email = document.createElement('p');
    email.textContent = reviews.email;
    email.className = 'meta';

    article.append(title, state, email);
    ReviewsList.append(article);
}

async function loadReviews() {
    try {
        const response = await fetch(REVIEWS_URL);
        if (!response.ok) {
            throw new Error(`Помилка HTTP! статус: ${response.status}`);
        }
        const reviews = await response.json();
        
        ReviewsStatus.remove();
        for (const review of reviews) {
            renderReviews(review);
        }
    } catch (error) {
        ReviewsStatus.textContent = `Не вдалося завантажити відгуки: ${error.message}`;
    }
}

loadReviews();

const DELAY_MS = 1000;

const contactFormDialog = document.getElementById('contact-dialog');
const contactFormClose = document.getElementById('contact-close');
const contactForm = document.getElementById('contact-form');

function openContactForm() {
  if (sessionStorage.getItem('contactClosed')) return;   // уже закривали
  contactFormDialog.showModal();
}

function rememberClosed() {
  sessionStorage.setItem('contactClosed', 'yes');
}

contactFormClose.addEventListener('click', () => contactFormDialog.close());
contactFormDialog.addEventListener('close', rememberClosed);  
contactForm.addEventListener('submit', rememberClosed);

setTimeout(openContactForm, DELAY_MS);

const themeToggle = document.getElementById('theme-toggle');

function setMode(isDark) {
  document.body.classList.toggle('dark', isDark);
  themeToggle.setAttribute('aria-checked', isDark);
}

function autoTheme() {
  const hours = new Date().getHours();
  const isNight = hours >= 21 || hours < 7;
  setTheme(isNight);
}

themeToggle.addEventListener('click', () => {
  const isDarkNow = document.body.classList.contains('dark');
  setTheme(!isDarkNow);
});

autoTheme();
