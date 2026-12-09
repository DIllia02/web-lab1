const Koa = require('koa');
const serve = require('koa-static');
const path = require('path');
const bodyParser = require('koa-bodyparser');
const Router = require('@koa/router');
const {mkdir,appendFile} = require('node:fs/promises');
const {randomUUID} = require('node:crypto')

const HOST = '0.0.0.0';
const PORT = 3000;
const PATH = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const FEEDBACK_FILE = path.join(DATA_DIR, 'feedback.jsonl');

const app = new Koa();
const router = new Router();

function validateContactData(body) {

    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
        return 'Невірний формат даних';
    }

    const TEXT_FIELDS = [
        {key: 'name', label: "Ім'я", maxLength: 50},
        {key: 'email', label: 'Email', maxLength: 100},
        {key: 'subject', label: 'Тема', maxLength: 150},
        {key: 'message', label: 'Повідомлення', maxLength: 2000},
    ];

    for (const field of TEXT_FIELDS) {
        const value = body[field.key];
        if (typeof value !== 'string') {
            return `Поле "${field.label}" повинно бути рядком`;
        }
        if (value.trim() === '') {
            return `Поле "${field.label}" не може бути порожнім`;
        }
        if (value.trim().length > field.maxLength) {
            return `Поле "${field.label}" не може перевищувати ${field.maxLength} символів`;
        }
    }

    const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!EMAIL_PATTERN.test(body.email.trim())) {
        return 'Невірний формат Email';
    }

    if (!Number.isInteger(body.rating) || body.rating < 1 || body.rating > 5) {
        return 'Оцінка повинна бути цілим числом від 1 до 5';
    }

    return null;
}

router.post('/api/contact', async (ctx) => {
    const body = ctx.request.body;
    const error = validateContactData(body);
    if (error) {
        ctx.status = 400;
        ctx.body = {ok: false, error};
        return;
    }
    const feedbackEntry = {
        id: randomUUID(),
        name: body.name.trim(),
        email: body.email.trim(),
        subject: body.subject.trim(),
        rating: body.rating,
        message: body.message.trim(),
        timestamp: new Date().toISOString()
    };
    try {
        await mkdir(DATA_DIR, {recursive: true});
        await appendFile(FEEDBACK_FILE, JSON.stringify(feedbackEntry) + '\n', 'utf8');
        ctx.body = {ok: true, message: 'Дякуємо за ваш відгук!', id: feedbackEntry.id};
    } catch (err) {
        console.error('Помилка при збереженні відгуку:', err);
        ctx.status = 500;
        ctx.body = {ok: false, error: 'Внутрішня помилка сервера'};
    }

    ctx.status = 201;
    ctx.body = {ok: true, message: 'Дякуємо за ваш відгук!',id: feedbackEntry.id};

});

app.use(serve(PATH));
app.use(bodyParser({enableTypes: ['json'], jsonLimit: '10kb'}));
app.use(router.routes());

app.listen(PORT, HOST, () => {
  console.log(`Сервер запущений на  http://${HOST}:${PORT}`);
  console.log(`Статичні файли віддаються з: ${PATH}`);
});