Personal Dev CLI (sacerdot-create-app)
0. Контекст и цель

Создать персональный CLI-инструмент на Node.js + TypeScript для генерации фронтенд-проектов одной командой. Инструмент не генерирует файлы с нуля, а копирует готовые эталонные шаблоны из папки templates/, заменяет имя проекта и выполняет пост-установку.

Ключевой принцип: детерминизм. Одна и та же команда с одними и теми же ответами должна давать один и тот же результат. Никакой «умной» генерации, никаких вариаций.

Целевой пользователь: автор инструмента (личное использование). Публичная публикация в npm — опционально, но архитектура должна это позволять.
1. Стек CLI
   Компонент	Выбор	Примечание
   Среда	Node.js LTS	>=20
   Язык	TypeScript, strict: true
   Парсинг команд	commander
   Интерактивные вопросы	prompts
   Копирование шаблонов	fs-extra
   Запуск команд	execa
   Цветной вывод	picocolors
   Сборка	tsup	Собрать в один файл dist/index.js, format esm или cjs

Запрещено: добавлять зависимости сверх списка без обоснования. Никаких inquirer, chalk, ora — только указанные библиотеки.
2. Структура репозитория CLI
   text

sacerdot-create-app/
├── src/
│   ├── index.ts          # Точка входа, регистрация команды
│   ├── prompts.ts        # Все интерактивные вопросы
│   ├── generator.ts      # Копирование шаблона + замена имени
│   └── utils.ts          # Вспомогательные функции (валидация имени, лог)
├── templates/
│   ├── next-app-fsd/     # Эталонный шаблон (см. раздел 4)
│   └── react-vite-fsd/   # (позже, не в MVP)
├── package.json          # "bin": { "sacerdot-create-app": "./dist/index.js" }
├── tsconfig.json
└── tsup.config.ts

3. Поведение CLI (User Flow)
   3.1. Запуск
   bash

npx sacerdot-create-app my-new-project
# или
pnpm dlx sacerdot-create-app my-new-project

Аргумент my-new-project — опциональный. Если не передан, имя спрашивается интерактивно.
3.2. Вопросы (строго в этом порядке)

    Название проекта — если не передан аргументом. Валидация: только [a-z0-9-], не пустое, папка не должна существовать.

    Фреймворк — выбор из списка. Next.js: версия 16 (App Router). Список расширяемый (массив в prompts.ts).

    Инициализировать Git? — Y/n, по умолчанию Y.

Запрещено спрашивать что-либо ещё (пакетный менеджер, Tailwind-версию, FSD-алиасы). Всё захардкожено под предпочтения автора.
3.3. Действия после ответов

    Проверить, что целевая папка не существует. Если существует — ошибка и выход с кодом 1.

    Скопировать templates/next-app-fsd → ./<project-name> через fs-extra.copy.

    Прочитать <project-name>/package.json, заменить поле name на имя проекта. Записать обратно с отступом 2 пробела.

    Выполнить pnpm install в целевой папке через execa. Если pnpm не найден — вывести понятную ошибку и не падать молча.

    Если выбрано «Git»: git init, git add ., git commit -m "Initial commit from sacerdot-create-app".

    Вывести финальное сообщение:

text

✅ Проект <project-name> создан!

cd <project-name>
pnpm dev

3.4. Обработка ошибок

    Любая ошибка на шаге 2–5 → вывести сообщение через picocolors.red, не удалять созданную папку (пользователь должен видеть, что произошло), выйти с кодом 1.

    Прерывание пользователем (Ctrl+C) → выход с кодом 130.

4. Требования к шаблону next-app-fsd
   4.1. Стек шаблона (зафиксирован)
   Компонент	Версия	Примечание
   Next.js	16.x (последний патч)	App Router, TypeScript
   React	19.x	Как требует Next 16
   Tailwind CSS	3.x (последний патч)	Не 4.x — сознательный выбор ради стабильности
   Shadcn/UI	актуальный CLI	Компоненты кладутся в src/shared/ui
   ESLint	flat config, ESLint 9
   Prettier	+ prettier-plugin-tailwindcss
   Пакетный менеджер	pnpm
   4.2. Структура (FSD, минимальная)
   text

src/
├── app/
│   ├── layout.tsx        # корневой layout
│   ├── page.tsx          # ЕДИНСТВЕННАЯ страница (см. 4.3)
│   └── globals.css       # @tailwind base/components/utilities + CSS-переменные Shadcn
├── shared/
│   ├── ui/               # button.tsx, input.tsx, card.tsx (от Shadcn)
│   ├── lib/              # utils.ts (cn от Shadcn)
│   └── config/           # константы (пустой index.ts с примером)
├── widgets/              # пустая папка с .gitkeep
├── features/             # пустая папка с .gitkeep
└── entities/             # пустая папка с .gitkeep

Важно: страница одна и лежит прямо в app/page.tsx, без вложенных route-папок. Пользователь должен иметь возможность удалить её содержимое и ничего не сломать.
4.3. Содержимое app/page.tsx

Демонстрационный блок, показывающий, что Shadcn + Tailwind работают:

    <Card> (Shadcn) с заголовком «sacerdot-create-app».

    Внутри: <Input placeholder="Введите что-нибудь..." /> и <Button>Кнопка</Button>.

    Никакой логики, никаких useState, никаких обработчиков. Только разметка.

    Импорты — через алиас @/shared/ui/....

4.4. Tailwind-конфиг: пустые токены

В tailwind.config.ts (или .js, если Shadcn CLI требует) в theme.extend должны быть только имена токенов, без значений:
ts

theme: {
extend: {
colors: {
// brand: {},
// surface: {},
// muted: {},
},
boxShadow: {
// soft: '',
// card: '',
},
},
}

Токены Shadcn (background, foreground, primary и т.д.) остаются как есть — они нужны для работы компонентов. Речь именно о пользовательских токенах: они должны быть закомментированы, чтобы пользователь сам вписал значения.
4.5. TypeScript и алиасы

    strict: true.

    Алиас @/* → src/* в tsconfig.json и в components.json (Shadcn).

    components.json настроен так, чтобы npx shadcn add <component> клал компоненты в src/shared/ui, а utils — в src/shared/lib/utils.ts.

4.6. ESLint: контроль границ FSD

Подключить eslint-plugin-fsd-rule (или @lapidix/eslint-plugin-boundaries, если первый не совместим с ESLint 9 flat config). Настроить правило, запрещающее импорты из нижних слоёв в верхние:

    app может импортировать всё.

    widgets — только features, entities, shared.

    features — только entities, shared.

    entities — только shared.

    shared — ничего из верхних слоёв.

Правило должно быть в режиме error. Если плагин несовместим с flat config — использовать @lapidix/eslint-plugin-boundaries.
4.7. Скрипты в package.json
json

"scripts": {
"dev": "next dev",
"build": "next build",
"start": "next start",
"lint": "eslint .",
"format": "prettier --write \"src/**/*.{ts,tsx,css}\"",
"typecheck": "tsc --noEmit",
"check": "pnpm format && pnpm lint && pnpm typecheck"
}

4.8. CI

Файл .github/workflows/ci.yml:

    Триггер: push и pull_request в main.

    Шаги: pnpm install --frozen-lockfile, pnpm check, pnpm build.

    Node.js 20, pnpm/action-setup.

5. Что НЕ входит в MVP

   Шаблон react-vite-fsd (добавляется позже, структура CLI должна это позволять).

   Публикация в npm.

   Поддержка npm / yarn как пакетных менеджеров.

   Интерактивный выбор Tailwind-версии.

   Кастомизация FSD-алиасов.

   Тесты CLI (юнит-тесты не требуются, достаточно ручной проверки через npm link).

6. Критерии готовности (Definition of Done)

   □

   pnpm build в репозитории CLI собирает dist/index.js без ошибок.
   □

   npm link → sacerdot-create-app test-app создаёт папку test-app с корректным package.json (поле name = test-app).
   □

   В созданном проекте pnpm install проходит без ошибок.
   □

   В созданном проекте pnpm check проходит без ошибок (format → lint → typecheck).
   □

   В созданном проекте pnpm build проходит без ошибок.
   □

   pnpm dev в созданном проекте открывает страницу с работающими Card, Input, Button (стили Tailwind применяются, кнопка выглядит как кнопка Shadcn).
   □

   ESLint в созданном проекте падает при попытке импортировать @/features/... из src/shared/... (проверка контроля слоёв).
   □

   CI-файл в созданном проекте валиден (YAML парсится, шаги соответствуют 4.8).
   □

   Повторный запуск sacerdot-create-app test-app при существующей папке test-app выдаёт ошибку и не перезаписывает файлы.

7. Порядок работы агента

   Сначала шаблон. Собрать templates/next-app-fsd до состояния, когда pnpm check и pnpm build проходят локально. Это фундамент.

   Потом CLI. Написать src/index.ts, prompts.ts, generator.ts. Проверить через npm link.

   Потом интеграция. Прогнать sacerdot-create-app test-app на чистой машине (или в чистой папке) и пройти чек-лист раздела 6.

   Не начинать с CLI. Без работающего шаблона CLI нечего копировать.

