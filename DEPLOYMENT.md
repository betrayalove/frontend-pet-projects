# Deployment: Vercel и Render

Эта инструкция описывает настройки четырёх отдельных репозиториев. Витрина `frontend-pet-projects` сама не разворачивает приложения. Существующие backend магазина и админ-панели работают на Render. Проверяйте фактический SHA и health после каждого изменения: публикация исходников сама по себе не подтверждает успешный deployment.

## Frontend на Vercel

Подключите каждый GitHub-репозиторий как отдельный проект Vercel, production branch `main`, root directory `./`, Node.js 24.x. Используйте имеющийся `vercel.json`; не копируйте настройки между приложениями.

| Репозиторий | Framework / результат сборки | Установка | Сборка |
| --- | --- | --- | --- |
| `ecommerce-shop` | Other / `dist` + API gateway | `npm ci` | `npm run build` |
| `blog-seo` | Next.js / управляет Vercel | `npm ci` | `npm run build` |
| `dashboard-admin` | Vite / `dist` + API gateway | `npm ci` | `npm run build` |
| `habit-tracker` | Vite / `dist` | `npm ci` | `npm run build` |

Блог и трекер не требуют отдельного сервера. У магазина и админ-панели Vercel function `api/proxy.js` передаёт REST в Render: браузер обращается к `/api` собственного frontend-домена. SPA fallback в конфигурациях магазина, админ-панели и трекера позволяет открывать вложенные ссылки напрямую.

Для публичного портфолио используйте production alias и проверьте Deployment Protection: посетитель без входа в Vercel должен видеть приложение. Адрес админ-панели — [dashboard-admin-six-pi.vercel.app](https://dashboard-admin-six-pi.vercel.app); frontend доступен без входа в Vercel, API подключён через first-party gateway.

## Переменные Vercel

Задайте переменные в настройках соответствующего проекта и окружения, затем создайте новый deployment. Значения серверных секретов в Git не добавляйте. Названия с `VITE_` и `NEXT_PUBLIC_` доступны frontend: помещать JWT secrets в них нельзя.

| Проект | Переменная | Назначение |
| --- | --- | --- |
| Магазин | `API_ORIGIN` | HTTPS-origin работающего Render API, без `/api` и завершающего `/` |
| Магазин | `GATEWAY_ORIGIN` | Canonical frontend-origin при смене публичного домена; согласуйте с `CORS_ORIGIN` backend |
| Админ-панель | `API_ORIGIN` | HTTPS-origin Render API, без `/api` |
| Админ-панель | `GATEWAY_ORIGIN` | Canonical frontend-origin, согласованный с ALLOWED_ORIGINS backend |
| Админ-панель | `VITE_WS_URL` | Публичный WSS URL того же Render-сервиса с путём `/ws` |
| Блог | `NEXT_PUBLIC_SITE_URL` | Production origin для canonical, OG и sitemap; текущий default — `https://blog-seo-swart.vercel.app` |
| Трекер | — | Обязательных переменных нет |

`API_ORIGIN` используется серверным gateway. В production не задавайте прямой внешний API в старые `VITE_API_URL` магазина или `VITE_API_BASE` админ-панели: браузер всегда использует `/api` через Vercel; устаревшие прямые API-переменные игнорируются кодом. У админ-панели WS идёт прямо на Render с одноразовым ticket, поэтому `VITE_WS_URL` остаётся необходимой build-переменной. Для preview блога оставляйте canonical origin публичного production-сайта.

## Backend на Render

Для магазина и админ-панели используйте существующий сервис либо Blueprint из `render.yaml` соответствующего репозитория. Не создавайте дублирующий сервис, если нужный уже подключён. Для ручной настройки:

| Параметр | Магазин | Админ-панель |
| --- | --- | --- |
| Repository | `betrayalove/ecommerce-shop` | `betrayalove/dashboard-admin` |
| Branch | `main` | `main` |
| Runtime | Node | Node |
| Root directory | `server` | `server` |
| Build command | `npm ci` | `npm ci --omit=dev` |
| Start command | `npm start` | `npm start` |
| Health check | `/health` | `/health` |
| Node | 24 | 24 |

Render предоставляет `PORT`: HTTP и WebSocket используют один listener; отдельный `WS_PORT` не нужен. Дождитесь успешной установки и статуса Live, проверьте `/health`, затем настройте frontend на полученный origin.

Общие server variables: `NODE_ENV` со значением production, `NODE_VERSION` для Node 24 и **`JWT_SECRET`** — отдельный случайный секрет не менее 32 байт для каждого сервиса. Blueprint генерирует ключ автоматически; при ручной настройке используйте генератор секретов менеджера паролей. Сохраните фактические значения только в настройках хостинга/секретов. Production отклоняет отсутствующий или короткий ключ; смена JWT secret завершает старые сессии.

Дополнительно для магазина задайте `CORS_ORIGIN`: точные разрешённые frontend-origin через запятую; canonical origin gateway должен входить в список. Для админ-панели задайте `ALLOWED_ORIGINS`: точные разрешённые frontend-origin через запятую, включая production alias. Не используйте wildcard origin с cookie. Опциональный `DATA_FILE` задаёт путь к файлу данных; `DEMO_PASSWORD` магазина применяется при первом создании демо-пользователя.

## CI и автоматическая публикация

В каждом приложении есть GitHub Actions workflow `ci.yml`: Node 24, чистая установка, typecheck, unit/API-тесты при наличии backend, аудит, production build и Playwright Chromium. Workflow витрины проверяет только локальные документы.

Стандартная Git integration Vercel запускает deployment после push независимо от GitHub Actions: автоматически блокирующего gate в этом репозитории нет. Для публикации проверенных изменений настройте protected `main` с обязательным успешным CI перед merge. Render поддерживает Auto Deploy «After CI Checks Pass»; включите этот режим для нужного существующего сервиса или примените соответствующий `autoDeployTrigger` из Blueprint. Настройки аккаунтов и защиты ветки необходимо проверить отдельно.

Обычной Git integration не нужен Vercel token в исходниках или GitHub Actions. Если позже появится отдельный deployment workflow, сохраните `VERCEL_TOKEN` в GitHub Actions Secrets, а идентификаторы проекта/организации — в предусмотренных настройках workflow. В текущем workflow таких credential-зависимых job нет.

## Данные и бесплатный хостинг

Магазин сохраняет пользователей в `server/data/users.json`, админ-панель — в `server/.data/users.json` либо в `DATA_FILE`. Это демонстрационное файловое хранилище. На бесплатном Render файловые изменения могут исчезнуть при redeploy или замене инстанса, сервис засыпает при простое, первый запрос может быть медленным. Для сохранения данных между такими событиями нужна внешняя БД или постоянный диск. Платные ресурсы автоматически не создаются.

Привычки хранятся в localStorage конкретного браузера и origin; смена домена не переносит их автоматически. Mock-вход блога сбрасывается после обновления страницы. Не вводите реальные персональные данные в демонстрационные аккаунты.

## Проверка после deployment

1. Проверьте успешный GitHub CI и фактический SHA deployment в Vercel/Render; зелёный локальный тест сам по себе этого не подтверждает.
2. У обоих backend проверьте `/health`. Во frontend проверьте ответы `/api` через Vercel, вход, refresh и logout. У магазина откройте `/account`, проверьте профиль и корзину.
3. У админ-панели откройте `/users` напрямую, убедитесь, что refresh сохраняет маршрут, удаление сохраняется после повторной загрузки списка, а WS действительно получает обновления.
4. У трекера откройте `/habits`, `/stats` и `/settings` напрямую и после refresh; сравните отметку одного дня в неделе и месяце.
5. У блога проверьте canonical production URL, `/robots.txt`, `/sitemap.xml`, `/og-default.png`, article metadata и JSON-LD в HTML статьи.
6. Повторите публичную проверку в браузере без сессии владельца Vercel. HTTP 200 от страницы входа Vercel не подтверждает доступность приложения.
