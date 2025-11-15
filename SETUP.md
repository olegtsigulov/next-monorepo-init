# Швидкий старт проєкту Performo

## 📦 Встановлення

### 1. Встановіть залежності

```bash
pnpm install
```

### 2. Налаштуйте середовище

Створіть файл `.env` у корені проєкту:

```bash
cp .env.example .env
```

Згенеруйте секретний ключ для Better Auth:

```bash
npx better-auth secret
```

Заповніть `.env` файл:

```env
BETTER_AUTH_SECRET=your_generated_secret_here
DATABASE_URL=postgresql://performo:performo@localhost:5432/performo
REDIS_URL=redis://localhost:6379
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_WEB_URL=http://localhost:3000
```

### 3. Запустіть базу даних

```bash
# Запуск PostgreSQL та Redis через Docker
docker compose up postgres redis -d
```

Або використовуйте локальні інстанси PostgreSQL та Redis.

### 4. Застосуйте міграції

```bash
# Згенеруйте міграції
pnpm --filter @performo/database db:generate

# Застосуйте міграції
pnpm --filter @performo/database db:migrate
```

### 5. Запустіть додатки

```bash
# Запуск всіх додатків
pnpm dev

# Або окремо:
pnpm --filter @performo/api dev     # API на http://localhost:3001
pnpm --filter @performo/web dev     # Web на http://localhost:3000
```

## 🛠️ Корисні команди

### Розробка

```bash
pnpm dev              # Запуск усіх додатків
pnpm build            # Збірка всіх додатків
pnpm lint             # Перевірка коду
pnpm lint:fix         # Автовиправлення помилок
pnpm format           # Форматування коду
pnpm test             # Запуск тестів
```

### База даних

```bash
# Генерація міграцій після зміни схем
pnpm --filter @performo/database db:generate

# Застосування міграцій
pnpm --filter @performo/database db:migrate

# Відкрити Drizzle Studio (GUI для БД)
pnpm --filter @performo/database db:studio
```

### Робота з окремими пакетами

```bash
# API
pnpm --filter @performo/api dev
pnpm --filter @performo/api build
pnpm --filter @performo/api test

# Web
pnpm --filter @performo/web dev
pnpm --filter @performo/web build
pnpm --filter @performo/web test

# Database
pnpm --filter @performo/database db:generate
pnpm --filter @performo/database db:migrate
pnpm --filter @performo/database db:studio
```

## 🔐 Автентифікація

Проєкт використовує **Better Auth** для автентифікації користувачів.

### Доступні ендпоінти:

- `POST /api/auth/sign-up/email` - Реєстрація нового користувача
- `POST /api/auth/sign-in/email` - Вхід
- `POST /api/auth/sign-out` - Вихід
- `GET /api/auth/get-session` - Отримання поточної сесії

### Приклад реєстрації:

```bash
curl -X POST http://localhost:3001/api/auth/sign-up/email \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Приклад входу:

```bash
curl -X POST http://localhost:3001/api/auth/sign-in/email \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

## 🐳 Docker

### Локальна розробка з Docker

```bash
docker compose up -d
```

Це запустить:
- PostgreSQL на порту 5432
- Redis на порту 6379
- Traefik як reverse proxy

### Production збірка

```bash
docker compose -f docker-compose.prod.yml up -d
```

## 🎨 Форматування коду з Biome

Проєкт використовує **Biome** для лінтингу та форматування:

```bash
# Перевірка коду
pnpm lint

# Автовиправлення
pnpm lint:fix

# Форматування
pnpm format
```

### VSCode

Встановіть розширення Biome:
- Відкрийте VSCode
- Перейдіть в Extensions (Cmd+Shift+X)
- Встановіть "Biome"
- Код буде автоматично форматуватися при збереженні

## 📝 Структура бази даних

Better Auth використовує наступні таблиці:

- `user` - користувачі (id, name, email, emailVerified, image, createdAt, updatedAt)
- `session` - сесії користувачів
- `account` - OAuth акаунти (для майбутніх провайдерів)
- `verification` - токени верифікації email

## 🚨 Можливі проблеми

### База даних не підключається

Переконайтеся що PostgreSQL запущено:

```bash
docker compose ps
```

Перевірте `DATABASE_URL` у `.env` файлі.

### Better Auth помилки

Переконайтеся що:
1. `BETTER_AUTH_SECRET` встановлено у `.env`
2. Міграції застосовано: `pnpm --filter @performo/database db:migrate`
3. Таблиці створено у базі даних

### Порти зайняті

Якщо порти 3000 або 3001 зайняті:

```bash
# Знайдіть процес
lsof -i :3000
lsof -i :3001

# Зупиніть процес
kill -9 <PID>
```

## 📚 Додаткова інформація

- [Better Auth Docs](https://better-auth.com)
- [Drizzle ORM Docs](https://orm.drizzle.team)
- [Next.js Docs](https://nextjs.org/docs)
- [Biome Docs](https://biomejs.dev)
- [Turborepo Docs](https://turbo.build/repo/docs)

