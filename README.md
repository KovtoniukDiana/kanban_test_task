Task Management Boards

Kanban-дошка. Будь-хто може анонімно створити борд, поділитись ним за ID і керувати картками у трьох фіксованих колонках — To Do, In Progress, Done — з підтримкою drag-and-drop.

Демо

Frontend: https://kanban-frontend-pied.vercel.app/
Backend: https://kanban-backend-jzx8.onrender.com

Бекенд розміщений на безкоштовному тарифі Render і довго завантажується після 15 хвилин без запитів. Перший запит після паузи може оброблятись до 30-50 секунд, поки сервіс піднімається. Фронтенд задеплоєний на Vercel.

Стек

Frontend: Next.js (App Router), TypeScript, Zustand, Tailwind CSS, @hello-pangea/dnd
Backend: NestJS, TypeScript, Prisma, PostgreSQL
Інструменти: ESLint + Prettier, Vitest (frontend) / Jest (backend), Docker + Docker Compose, GitHub Actions

Структура проєкту

backend/ — NestJS API (boards, cards, reorder логіка)
frontend/ — Next.js UI
docker-compose.yml
.github/workflows/ — CI для бека і фронта

Запуск через Docker (рекомендовано)

Піднімає Postgres, бек і фронт разом.

docker compose up -d

Frontend: http://localhost:3000
Backend API: http://localhost:5000
Postgres: доступний на localhost:5433

Перезбірка після змін коду:

docker compose build --no-cache
docker compose up -d

Зупинка і очищення бази:

docker compose down -v

Запуск без Docker
1. База даних

Локальний Postgres, або сервіс postgres з docker-compose:

docker compose up -d postgres

2. Backend

cd backend
cp .env.example .env
npm install
npx prisma migrate dev
npm run start:dev

API працює на http://localhost:5000

3. Frontend

cd frontend
cp .env.example .env.local
npm install
npm run dev

Застосунок працює на http://localhost:3000

Функціональність

Створення борду відбувається на головній сторінці за назвою — після цього відкривається сторінка /board/<id>. Поширення борду здійснюється через копіювання його ID з URL і передачу іншій особі, яка вводить цей ID у поле "Enter a board ID" на головній сторінці. Перейменування борду виконується натисканням на його назву на сторінці дошки — назва перетворюється на поле вводу; Enter або клік осторонь зберігає зміну, Esc скасовує. Видалення борду виконується кнопкою "Delete board" — дія незворотна, разом з бордом видаляються всі його картки. Додавання, редагування та видалення карток здійснюється через кнопку "+" внизу кожної колонки та іконки на самій картці. Перетягування карток підтримується як у межах колонки, так і між колонками.

Список усіх бордів відсутній навмисно — доступ здійснюється лише за ID, за принципом приватного посилання.

API

POST /boards — створення борду
GET /boards/:id — отримання борду з картками
PATCH /boards/:id — перейменування борду
DELETE /boards/:id — видалення борду
POST /boards/:boardId/cards — створення картки
PATCH /boards/:boardId/cards/:cardId — оновлення картки
DELETE /boards/:boardId/cards/:cardId — видалення картки
PATCH /boards/:boardId/cards/reorder — зміна порядку/колонки карток

Тестування

cd backend && npm run test
cd frontend && npm run test

Лінтинг

cd backend && npm run lint
cd frontend && npm run lint

Змінні середовища

backend/.env
DATABASE_URL="postgresql://postgres:postgrespassword@localhost:5433/kanban_db?schema=public"
PORT=5000

frontend/.env.local
NEXT_PUBLIC_API_URL=http://localhost:5000

CI

GitHub Actions виконує лінтинг і тестування (для фронтенду також збірку) при кожному push і pull request, що зачіпає backend/ або frontend/. Конфігурація в .github/workflows/.
