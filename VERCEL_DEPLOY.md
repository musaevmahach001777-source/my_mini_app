# Деплой на Vercel (бесплатно)

## 1. Залей проект на GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/ТВОЙ_ЛОГИН/my_mini_app.git
git push -u origin main
```

## 2. Подключи к Vercel

1. Зайди на [vercel.com](https://vercel.com)
2. Нажми **Add New Project**
3. Импортируй репозиторий с GitHub
4. Vercel автоматически определит Next.js — просто нажми **Deploy**
5. Готово. Сайт будет на `твой-проект.vercel.app`

## Альтернативы

- **Netlify** — netlify.com, аналогичный импорт из GitHub
- **Cloudflare Pages** — pages.cloudflare.com, через Git или drag-n-drop
