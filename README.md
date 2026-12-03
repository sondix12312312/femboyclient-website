This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Релиз лаунчера

1. Соберите мод в соседнем проекте `femrecode` командой `gradlew.bat assemble`.
2. На Windows запустите `npm run build` в `ClientAuth/launcher` с установленными Node.js и Python. Для другого исходного JAR задайте `ATHERYX_JAR_PATH`. Лимит сборки задаёт `LAUNCHER_MAX_BYTES` в байтах, по умолчанию 100 000 000.
3. Опубликуйте сайт вместе с созданным файлом `public/launcher/assets/<sha256>.zip`. Production по умолчанию использует EXE из GitHub-релиза `launcher-v1.0.4`. Для следующего релиза обновите ссылку в маршруте скачивания или задайте `LAUNCHER_DOWNLOAD_URL` на хостинге. На собственном Node-сервере можно задать абсолютный `LAUNCHER_DOWNLOAD_FILE` вне `public` и тот же `LAUNCHER_MAX_BYTES`.

Кабинет и вход лаунчера проверяют одну подписку Supabase. Перед каждым запуском сайт заново подтверждает подписку и привязку устройства. EXE содержит локальный мод и хеши файлов. Лаунчер скачивает отдельный ресурспак по SHA-256, включает его в Minecraft и загружает стандартные зависимости через Fabric и Minecraft. На ПК нужна Java 21. Публичная ссылка HTTPS-хранилища остаётся доступна тому, у кого уже есть её адрес. Проверка подписки при запуске от этого не зависит.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
