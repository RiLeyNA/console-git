# Console CAD/MDT - Setup Instructions

## Phase 1: Project Initialization Complete ✅

Вся структура проекта создана. Теперь выполните следующие шаги для запуска.

---

## Шаг 1: Запуск Docker Контейнеров

```bash
cd console/docker
docker-compose up -d
```

Проверьте, что контейнеры запущены:
```bash
docker-compose ps
```

Должны быть запущены:
- `console-postgres` (порт 5432)
- `console-redis` (порт 6379)
- `console-pgadmin` (порт 5050)

---

## Шаг 2: Настройка Backend

### 2.1 Установка зависимостей

```bash
cd ../backend
npm install
```

### 2.2 Создание .env файла

```bash
cp .env.example .env
```

Содержимое `.env`:
```env
NODE_ENV=development
PORT=3000
DEV_MODE=true
DATABASE_URL="postgresql://console_user:console_pass@localhost:5432/console_db?schema=public"
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
FORUM_API_URL=https://invasion-community.net/api
WS_CORS_ORIGIN=http://localhost:5173
LOG_LEVEL=debug
```

### 2.3 Генерация Prisma Client

```bash
npm run prisma:generate
```

### 2.4 Создание миграции БД

```bash
npm run prisma:migrate
```

Когда спросит имя миграции, введите: `init`

### 2.5 Заполнение БД тестовыми данными (опционально)

```bash
npm run prisma:seed
```

### 2.6 Запуск Backend

```bash
npm run start:dev
```

Backend будет доступен на: **http://localhost:3000**

Проверьте работу:
```bash
curl http://localhost:3000/api/server/status
```

Должно вернуться:
```json
{
  "signal100": false,
  "panic": false,
  "priority": false,
  "gamezone": "San Andreas"
}
```

---

## Шаг 3: Настройка Frontend

Откройте **новый терминал**.

### 3.1 Установка зависимостей

```bash
cd console/frontend
npm install
```

### 3.2 Создание .env файла

```bash
cp .env.example .env
```

Содержимое `.env`:
```env
VITE_API_URL=http://localhost:3000
VITE_WS_URL=ws://localhost:3000
VITE_DEV_MODE=true
VITE_APP_NAME=Console CAD/MDT
VITE_APP_VERSION=2.0.0
```

### 3.3 Запуск Frontend

```bash
npm run dev
```

Frontend будет доступен на: **http://localhost:5173**

---

## Проверка Работы Системы

### 1. PgAdmin (Управление БД)

- URL: http://localhost:5050
- Email: `admin@console.local`
- Password: `admin`

Добавьте сервер:
- Host: `postgres` (или `localhost`)
- Port: `5432`
- Database: `console_db`
- Username: `console_user`
- Password: `console_pass`

### 2. Prisma Studio (GUI для БД)

```bash
cd backend
npm run prisma:studio
```

Откроется на: **http://localhost:5555**

### 3. Backend Health Check

```bash
curl http://localhost:3000/api/server/status
```

### 4. Frontend

Откройте браузер: **http://localhost:5173**

Должна отобразиться стартовая страница с сообщением о завершении Phase 1.

---

## Структура Проекта

```
console/
├── docker/
│   └── docker-compose.yml          ✅ Создано
├── backend/
│   ├── src/
│   │   ├── main.ts                 ✅ Создано
│   │   ├── app.module.ts           ✅ Создано
│   │   ├── prisma/                 ✅ Создано
│   │   │   ├── prisma.module.ts
│   │   │   └── prisma.service.ts
│   │   ├── auth/                   ✅ Создано
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── guards/
│   │   │   │   └── dev-auth.guard.ts
│   │   │   └── decorators/
│   │   │       └── current-user.decorator.ts
│   │   ├── users/                  ✅ Создано
│   │   │   ├── users.module.ts
│   │   │   ├── users.service.ts
│   │   │   └── users.controller.ts
│   │   └── settings/               ✅ Создано
│   │       ├── settings.module.ts
│   │       ├── settings.service.ts
│   │       └── settings.controller.ts
│   ├── prisma/
│   │   ├── schema.prisma           ✅ Создано
│   │   └── seed.ts                 ✅ Создано
│   ├── package.json                ✅ Создано
│   ├── tsconfig.json               ✅ Создано
│   └── .env.example                ✅ Создано
└── frontend/
    ├── src/
    │   ├── main.tsx                ✅ Создано
    │   ├── App.tsx                 ✅ Создано
    │   ├── assets/
    │   │   └── css/
    │   │       ├── variables.css   ✅ Создано
    │   │       └── main.css        ✅ Создано
    │   ├── services/
    │   │   └── api.ts              ✅ Создано
    │   ├── store/
    │   │   ├── authStore.ts        ✅ Создано
    │   │   └── settingsStore.ts    ✅ Создано
    │   └── types/
    │       └── index.ts            ✅ Создано
    ├── package.json                ✅ Создано
    ├── vite.config.ts              ✅ Создано
    ├── tsconfig.json               ✅ Создано
    └── index.html                  ✅ Создано
```

---

## Доступные API Endpoints (Phase 1)

### Auth
- `POST /api/auth` - Authentication (Dev Mode bypass)
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/user/profile` - Get user profile
- `POST /api/user/notebook` - Update notebook
- `POST /api/user/wallpaper` - Update wallpaper
- `POST /api/user/select_dept` - Select department
- `POST /api/user/mute` - Toggle muted buttons

### Settings
- `GET /api/server/aop` - Get gamezone
- `GET /api/server/sto` - Get signal100 state
- `GET /api/server/status` - Get all server status

---

## Dev Mode (Режим Разработки)

Когда `DEV_MODE=true` в backend и `VITE_DEV_MODE=true` в frontend:

### Backend
- Пропускает валидацию сессий форума
- Принимает заголовки `x-dev-user-id` и `x-dev-role`
- Возвращает mock данные для авторизации

### Frontend
- Показывает селектор пользователя (будет добавлен в Phase 2)
- Инжектит dev заголовки в API запросы
- Сохраняет выбранного пользователя в localStorage

---

## Troubleshooting

### Ошибка "Port 5432 already in use"
```bash
# Остановите локальный PostgreSQL
sudo systemctl stop postgresql
# или на Mac:
brew services stop postgresql
```

### Ошибка "Prisma Client not generated"
```bash
cd backend
npm run prisma:generate
```

### Frontend не подключается к Backend
1. Убедитесь, что backend запущен: `curl http://localhost:3000/api/server/status`
2. Проверьте `.env` файлы
3. Проверьте консоль браузера на ошибки CORS

### Docker контейнеры не запускаются
```bash
cd docker
docker-compose down -v
docker-compose up -d --build
```

---

## Следующие Шаги (Phase 2)

После успешного запуска Phase 1, будут реализованы:

- [ ] WebSocket Gateway (real-time events)
- [ ] Situations Module (Calls/Incidents)
- [ ] Characters Module (NCIC/DMV/FLD)
- [ ] Citations Module
- [ ] BOLO Module
- [ ] Frontend Pages (Login, MDT, CAD, Civil)
- [ ] Dev User Selector Component

---

## Команды Разработки

### Backend
```bash
npm run start:dev      # Dev mode с hot reload
npm run build          # Production build
npm run prisma:studio  # Открыть Prisma Studio
npm run prisma:migrate # Создать миграцию
```

### Frontend
```bash
npm run dev      # Dev mode с hot reload
npm run build    # Production build
npm run preview  # Preview production build
```

### Docker
```bash
docker-compose up -d      # Запустить контейнеры
docker-compose down       # Остановить контейнеры
docker-compose logs -f    # Просмотр логов
docker-compose restart    # Перезапуск
```

---

🎉 **Phase 1 Complete!** Базовая структура проекта готова к разработке.
