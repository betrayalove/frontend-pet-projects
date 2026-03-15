# 🧩 Демо-проекты

Несколько приложений на **React** и **TypeScript** — от SPA до Next.js, с разным стеком и задачами. Каждый проект развёрнут онлайн: можно открыть по ссылке и посмотреть код в отдельном репозитории.

---

## Проекты

- [🛒 Интернет-магазин](#интернет-магазин)
- [📝 Блог с SEO](#блог-с-seo)
- [📊 Админ-дашборд](#админ-дашборд)
- [✅ Трекер привычек](#трекер-привычек)

---

<a id="интернет-магазин"></a>
### 🛒 Интернет-магазин

Каталог с фильтрами, корзина, регистрация и вход, личный кабинет. Работа с API (Express), авторизация через JWT в httpOnly cookie.

- **State:** Redux Toolkit, RTK Query
- **Запросы к API:** RTK Query
- **Стили:** SASS
- **Роутинг:** React Router v6
- **Сборка:** Webpack
- **Backend:** Node.js, Express, JWT (httpOnly cookie), CORS

**Демо:** [ecommerce-shop-seven-phi.vercel.app](https://ecommerce-shop-seven-phi.vercel.app) · **Код:** [github.com/betrayalove/ecommerce-shop](https://github.com/betrayalove/ecommerce-shop)

---

<a id="блог-с-seo"></a>
### 📝 Блог с SEO

Лендинг, блог со статьями из Markdown, страницы «О проекте» и «Контакты». Метаданные и Open Graph для соцсетей и поиска, переключатель светлой/тёмной темы.

- **Framework:** Next.js 14 (App Router)
- **State:** React Context (тема, mock-авторизация)
- **Стили:** Tailwind CSS
- **Рендер:** SSG (статика)
- **Контент:** Markdown (gray-matter, react-markdown)
- **SEO:** metadata, generateMetadata, Open Graph

**Демо:** [blog-seo-swart.vercel.app](https://blog-seo-swart.vercel.app) · **Код:** [github.com/betrayalove/blog-seo](https://github.com/betrayalove/blog-seo)

---

<a id="админ-дашборд"></a>
### 📊 Админ-дашборд

Вход по логину и паролю, дашборд с метриками и графиками (Recharts), таблица пользователей с сортировкой и пагинацией. Обновления в реальном времени через WebSocket.

- **State:** Zustand
- **Стили:** CSS Modules
- **Роутинг:** React Router v6
- **Сборка:** Vite
- **Графики:** Recharts
- **Backend:** Node.js, Express, JWT (httpOnly cookie), WebSocket (ws)

**Демо:** [dashboard-admin (Vercel)](https://dashboard-admin-lrktdbt6h-betrayaloves-projects.vercel.app) · **Код:** [github.com/betrayalove/dashboard-admin](https://github.com/betrayalove/dashboard-admin)

---

<a id="трекер-привычек"></a>
### ✅ Трекер привычек

Сетка «дни × привычки» с отметками, добавление и редактирование привычек, статистика, настройки темы и периода. Данные в localStorage.

- **State:** MobX
- **Стили:** styled-components
- **Роутинг:** React Router v6
- **Сборка:** Vite
- **Хранение данных:** localStorage

**Демо:** [habit-tracker-delta-black.vercel.app](https://habit-tracker-delta-black.vercel.app) · **Код:** [github.com/betrayalove/habit-tracker](https://github.com/betrayalove/habit-tracker)

---

## Тестовый доступ

| Проект           | Логин            | Пароль   |
|------------------|------------------|----------|
| Интернет-магазин | `admin@test.com` | `123456` |
| Дашборд          | `admin`          | `admin`  |

Остальные два проекта не требуют входа.

---

Подробные инструкции по запуску и структуре — в **README** каждого репозитория.
