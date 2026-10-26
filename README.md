# Frontend pet projects

Четыре учебных приложения на React и TypeScript: магазин, SEO-блог, админ-панель и трекер привычек. Здесь находятся описание и ссылки; исходники и независимый CI — в отдельных репозиториях. Сам репозиторий-витрина не содержит приложения или backend.

[![Магазин CI](https://github.com/betrayalove/ecommerce-shop/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/betrayalove/ecommerce-shop/actions/workflows/ci.yml)
[![Блог CI](https://github.com/betrayalove/blog-seo/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/betrayalove/blog-seo/actions/workflows/ci.yml)
[![Дашборд CI](https://github.com/betrayalove/dashboard-admin/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/betrayalove/dashboard-admin/actions/workflows/ci.yml)
[![Трекер CI](https://github.com/betrayalove/habit-tracker/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/betrayalove/habit-tracker/actions/workflows/ci.yml)

| Проект | Код | Публичный адрес |
| --- | --- | --- |
| Интернет-магазин | [ecommerce-shop](https://github.com/betrayalove/ecommerce-shop) | [Vercel](https://ecommerce-shop-seven-phi.vercel.app) |
| SEO-блог | [blog-seo](https://github.com/betrayalove/blog-seo) | [Vercel](https://blog-seo-swart.vercel.app) |
| Админ-панель | [dashboard-admin](https://github.com/betrayalove/dashboard-admin) | [Vercel production alias](https://dashboard-admin-six-pi.vercel.app) |
| Трекер привычек | [habit-tracker](https://github.com/betrayalove/habit-tracker) | [Vercel](https://habit-tracker-delta-black.vercel.app) |

**Deployment:** все четыре frontend опубликованы на Vercel, backend магазина и админ-панели — на Render. Node.js24, first-party cookie gateway и переменные окружения настроены. Значки CI показывают фактическое состояние проверок каждой main; рабочие сценарии опубликованных демо проверяются отдельно. Блог и трекер отдельного backend не требуют. Настройки публикации описаны в [DEPLOYMENT.md](DEPLOYMENT.md).

## Интернет-магазин

Каталог с фильтрами, карточки товаров, сохраняемая корзина, регистрация, вход и профиль пользователя. React 18, TypeScript, Redux Toolkit / RTK Query, React Router 7, Sass, Webpack и Express.

REST-запросы идут через `/api` того же frontend-origin: gateway Vercel передаёт их в Render и возвращает cookie. Сессия сохраняется после обновления страницы; logout отзывает сессии. Пароли хранятся как scrypt-хеши, production требует внешний JWT secret. Данные пользователей записываются в файл; ограничения бесплатного хостинга приведены в [инструкции deployment](DEPLOYMENT.md#данные-и-бесплатный-хостинг). Оформление заказов и оплата не реализованы.

## SEO-блог

Next.js 16 / React 19, App Router, TypeScript, Tailwind CSS и Context API. Главная, список статей, статические страницы Markdown-статей, «О проекте» и «Контакты».

У страниц собственные canonical и Open Graph URL; у статей — article metadata и BlogPosting JSON-LD. Sitemap, robots и OG-изображение генерируются при сборке. Inter раздаётся локально, сборка не скачивает Google Fonts. Markdown-превью очищены от разметки, даты публикации не зависят от часового пояса читателя. Вход — явно обозначенный mock без аккаунтов, backend и постоянной сессии; форма обратной связи не подключена.

## Админ-панель

React 18, TypeScript, Zustand, React Router 7, Recharts, CSS Modules и Vite; Express и WebSocket backend.

Cookie-сессия восстанавливает исходный вложенный маршрут после refresh. REST-метрики и графики используют выбранный период; название и тема применяются при запуске. Пользователи удаляются на сервере, выбор и пагинация пересчитываются. WebSocket использует `/ws` и одноразовый короткоживущий ticket, JWT не передаётся в браузерный JavaScript. Метрики и уведомления демонстрационные.

## Трекер привычек

React 18, TypeScript, MobX, React Router 7, styled-components и Vite. Недельная/месячная сетка, создание, изменение и удаление привычек, серии выполнения и прогресс недельной цели.

Неделя начинается в понедельник; воскресенья и границы месяцев включены корректно. Отметки используют единые локальные календарные даты в обоих режимах. Данные хранятся версионированным snapshot в localStorage; есть проверка старых данных, резервная копия и сообщения о сбоях хранилища. Старые UTC-отметки могут требовать ручной сверки: исходные данные сохраняются. Backend и регистрация отсутствуют.

## Оформление

Во всех четырёх приложениях используются Inter, единые светлая и тёмная палитры, нейтральные границы, синие основные действия, одинаковые радиусы карточек и кнопок. Шрифты раздаются локально. Формы и native controls следуют выбранной теме; браузерные регрессии проверяют контраст и переполнение на 390 и 1440 пикселях в обеих темах.

В магазине тема применяется также к корзине, карточке товара, входу и профилю; встроенные SVG-иллюстрации не зависят от внешнего image-сервиса. В блоге статьи ограничены читаемой шириной, списки и таблицы имеют собственные отступы, а Markdown-код получает серверную подсветку синтаксиса. Длинный код прокручивается внутри блока. В трекере семь колонок календаря выровнены между привычками; широкая таблица дашборда прокручивается внутри карточки.

## Локальный запуск

Нужны **Node.js 24** и npm 11. В каждом клонированном проекте выполните `nvm use`: `.nvmrc` и `engines` фиксируют поддерживаемую основную версию. Проекты запускаются отдельно; если работаете одновременно, меняйте порты согласно README соответствующего проекта.

Магазин:

```sh
git clone https://github.com/betrayalove/ecommerce-shop.git
cd ecommerce-shop
nvm use
npm ci
npm --prefix server ci
cp .env.example .env
npm start
```

Frontend: `http://localhost:4173`, API: `http://localhost:3080/api`.

Админ-панель:

```sh
git clone https://github.com/betrayalove/dashboard-admin.git
cd dashboard-admin
nvm use
npm ci
npm --prefix server ci
cp server/.env.example server/.env
npm start
```

Frontend: `http://localhost:5173`, API: `http://localhost:3081/api`, WebSocket: `/ws` на том же backend-порту. Vite проксирует API и WS локально.

Блог или трекер — в корне соответствующего клона:

```sh
nvm use
npm ci
npm run dev
```

По умолчанию блог открывается на `http://localhost:3000`, трекер — на `http://localhost:5173`. Dev-сервер блога необходимо остановить до production build в том же checkout.

## Проверки

Общие команды в каждом приложении:

```sh
npm run typecheck
npm test -- --runInBand
npm audit
npm run build
npx playwright install chromium
npm run e2e
```

Магазин и админ-панель дополнительно проверяют backend: `npm run test:server` и `npm --prefix server audit`. У блога, админ-панели и трекера есть `npm run lint`; у блога также `npm run test:ci` и `npm run test:markdown`. Для проверки production frontend админ-панели используйте `E2E_PREVIEW=1 npm run e2e`; его CI уже включает этот режим. E2E остальных проектов по умолчанию проверяют production-сборку. Браузерные тесты самостоятельно запускают необходимые локальные процессы.

GitHub Actions каждого проекта проверяет установку, типы, unit-тесты, зависимости, сборку и Chromium E2E. Статус локальных проверок не заменяет фактический GitHub CI или проверку опубликованного приложения.

## Демонстрационный доступ

| Проект | Логин | Пароль |
| --- | --- | --- |
| Магазин | `admin@test.com` | `123456` |
| Админ-панель | `admin` | `admin` |

Эти аккаунты предназначены для демонстрации, без реальных персональных данных. В магазине первоначальный пароль можно изменить через `DEMO_PASSWORD` до создания файла пользователей. Трекер входа не требует; вход блога работает только как mock.

## Проверка витрины

`node scripts/check-docs.mjs` проверяет обязательные ссылки, локальные Markdown-ссылки и базовый формат документов. CI витрины не выполняет сетевые запросы и не выдаёт их отсутствие ошибок за проверку доступности демо.
