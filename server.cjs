require('dotenv').config();

const Koa = require('koa');
const Router = require('koa-router');
const serve = require('koa-static');
const bodyParser = require('koa-bodyparser');
const { Resend } = require('resend');

const app = new Koa();
const router = new Router();
const resend = new Resend(process.env.RESEND_API_KEY);

app.use(serve('./public'));
app.use(bodyParser());

router.post('/api/contact', async (ctx) => {
    const { name, email, subject, message } = ctx.request.body;

    if (!name || !email || !subject || !message) {
        ctx.status = 400;
        ctx.body = { error: 'Заповніть усі поля' };
        return;
    }

    try {
        await resend.emails.send({
            from: 'onboarding@resend.dev',
            to: process.env.EMAIL_TO,
            subject: subject,
            html: `<p><strong>Від:</strong> ${name} (${email})</p><p>${message}</p>`
        });

        ctx.status = 200;
        ctx.body = { success: 'Лист успішно відправлено!' };

    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: 'Помилка при відправці' };
    }
});

app.use(router.routes()).use(router.allowedMethods());

const PORT = 3000;
app.listen(PORT, () => console.log(`Сервер працює: http://localhost:${PORT}`));