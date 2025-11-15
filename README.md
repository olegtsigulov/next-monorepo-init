# Performo Tech

Монорепозиторій для проєкту Performo з використанням Turborepo, Next.js, Better Auth, Drizzle ORM, PostgreSQL, Redis, Docker та Traefik.

## Технології

- **Frontend**: Next.js 14+ (App Router)
- **Backend**: Next.js 14+ (API Routes)
- **Auth**: Better Auth з email/password
- **Database**: PostgreSQL + Drizzle ORM
- **Cache**: Redis
- **Reverse Proxy**: Traefik
- **Orchestration**: Docker Compose
- **Monorepo**: Turborepo

## Структура проєкту

```
performo/
├── apps/
│   ├── web/          # Next.js фронтенд
│   └── api/          # Next.js бекенд API
├── packages/
│   ├── database/     # Drizzle ORM схеми та міграції
│   ├── shared/       # Спільні типи, утиліти, константи
│   └── tsconfig/     # Спільні TypeScript конфіги
├── docker/           # Dockerfiles
└── infrastructure/   # Traefik конфігурація
```

## Початок роботи

### 1. Встановлення залежностей

```bash
pnpm install
```

### 2. Налаштування середовища

Створіть файл `.env` на основі `.env.example`:

```bash
cp .env.example .env
```

Згенеруйте секрет для Better Auth:

```bash
npx better-auth secret
```

Додайте згенерований секрет у `.env`:

```
BETTER_AUTH_SECRET=your_generated_secret
```

### 3. Запуск бази даних локально

```bash
docker compose up postgres redis -d
```

### 4. Запуск міграцій

```bash
pnpm --filter @performo/database db:generate
pnpm --filter @performo/database db:migrate
```

### 5. Запуск додатків

```bash
# Запуск всіх додатків у режимі розробки
pnpm dev

# Або окремо:
pnpm --filter @performo/api dev
pnpm --filter @performo/web dev
```

## Команди

### Розробка

- `pnpm dev` - Запуск усіх додатків у режимі розробки
- `pnpm build` - Збірка всіх додатків
- `pnpm lint` - Перевірка коду з Biome
- `pnpm lint:fix` - Автоматичне виправлення помилок
- `pnpm format` - Форматування коду
- `pnpm test` - Запуск тестів

### База даних

- `pnpm --filter @performo/database db:generate` - Генерація міграцій
- `pnpm --filter @performo/database db:migrate` - Застосування міграцій
- `pnpm --filter @performo/database db:studio` - Відкриття Drizzle Studio

## Docker

### Локальна розробка з Docker

```bash
docker compose up -d
```

### Збірка та деплой

```bash
docker compose -f docker-compose.prod.yml up -d
```

## Better Auth

Проєкт використовує Better Auth для автентифікації:

- **Email/Password** - Базова автентифікація
- **Sessions** - Управління сесіями користувачів
- **API Routes** - `/api/auth/*` обробляються Better Auth

### API Endpoints

- `POST /api/auth/sign-up/email` - Реєстрація
- `POST /api/auth/sign-in/email` - Вхід
- `POST /api/auth/sign-out` - Вихід
- `GET /api/auth/get-session` - Отримання поточної сесії

## Архітектура

### Фронтенд (apps/web)

- Next.js App Router
- Better Auth клієнт для автентифікації
- Tailwind CSS для стилізації

### Бекенд (apps/api)

- Next.js API Routes
- Better Auth для автентифікації
- Redis для кешування
- PostgreSQL через Drizzle ORM

### База даних (packages/database)

- Drizzle ORM
- PostgreSQL
- Схеми: user, session, account, verification

## Деплой

### AWS EC2

1. Встановіть Docker та Docker Compose на EC2
2. Налаштуйте DNS записи для performo.tech
3. Клонуйте репозиторій
4. Налаштуйте `.env`
5. Запустіть `docker compose up -d`

### Traefik

- Автоматичне отримання SSL сертифікатів від Let's Encrypt
- Реверс-проксі для api.performo.tech та performo.tech
- CORS та заголовки безпеки

## Тестування

```bash
# Запуск всіх тестів
pnpm test

# Запуск тестів для конкретного пакету
pnpm --filter @performo/api test
pnpm --filter @performo/web test
```

## Ліцензія

MIT

