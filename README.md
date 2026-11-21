# sacerdot-create-app

Персональный CLI для детерминированного создания frontend-проектов из готовых шаблонов.

## Возможности

- Next.js 16, React 19, App Router, Tailwind CSS 3 и Shadcn/UI.
- React 19 + Vite 8, Tailwind CSS 3 и Shadcn/UI.
- TypeScript strict и минимальная FSD-структура.
- ESLint-контроль границ FSD.
- Axios, Zod и Zustand.
- Prettier, аудит зависимостей и GitHub Actions CI.
- Опциональная инициализация Git.

## Требования

- Node.js 20.19 или новее.
- pnpm.

## Использование

```bash
npx sacerdot-create-app my-project
```

или:

```bash
pnpm dlx sacerdot-create-app my-project
```

После выбора шаблона CLI скопирует файлы, изменит имя проекта в `package.json`, установит зависимости и предложит инициализировать Git.

```bash
cd my-project
pnpm dev
```

## Локальная разработка

```bash
pnpm install
pnpm check
npm link
sacerdot-create-app test-app
```

На Windows с ограниченной PowerShell execution policy используйте команды `pnpm.cmd`, `npm.cmd` и `sacerdot-create-app.cmd`.

## Лицензия

[MIT](LICENSE)
