# Console CAD/MDT - Quick Start

## 🚀 Быстрый Старт (5 минут)

### Шаг 1: Docker (30 сек)
```bash
cd console/docker
docker-compose up -d
```

### Шаг 2: Backend (2 мин)
```bash
cd ../backend
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate    # Введите "init" когда попросит имя миграции
npm run prisma:seed       # Опционально: тестовые данные
npm run start:dev &       # Запуск в фоне
```

### Шаг 3: Frontend (2 мин)
```bash
cd ../frontend
npm install
cp .env.example .env
npm run dev
```

### Шаг 4: Проверка ✅

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000/api/server/status
- **PgAdmin**: http://localhost:5050 (admin@console.local / admin)
- **Prisma Studio**: `npm run prisma:studio` (в папке backend)

---

## 🔧 Полная Документация

- [README.md](README.md) - Полная документация проекта
- [SETUP.md](SETUP.md) - Детальные инструкции по настройке
- [PROJECT_STATUS.md](PROJECT_STATUS.md) - Текущий статус проекта

---

## 📦 Что Установлено

### Backend
- NestJS 10.3
- Prisma 5.8 + PostgreSQL 15
- Socket.IO 4.6
- Passport + JWT

### Frontend
- React 18.2 + Vite 5.0
- TypeScript 5.3
- Zustand + TanStack Query
- Axios + Socket.IO Client

---

## 🎯 Тестовые Данные (После Seed)

### Пользователи
- **Admin**: fid=1, department=0
- **Officer**: fid=2, department=1 (LSPD)
- **Dispatcher**: fid=3, department=2 (CAD)
- **Civilian**: fid=4, department=3

### Департаменты
- LSPD (type=1, MDT)
- LSSD (type=1, MDT)
- Communications (type=2, CAD)
- Civilian (type=3, Civil)
- Fire Department (type=4, Fire)

### Настройки
- signal100: false
- panic: false
- priority: false
- gamezone: "San Andreas"

---

## 🐛 Troubleshooting

### Порт занят (5432, 3000, 5173)
```bash
# Найти процесс
lsof -i :5432
# Убить процесс
kill -9 <PID>
```

### Prisma Client не сгенерирован
```bash
cd backend
npm run prisma:generate
```

### Docker не запускается
```bash
cd docker
docker-compose down -v
docker-compose up -d --build
```

---

## 📞 Помощь

Если что-то не работает:
1. Проверьте, что Docker запущен: `docker ps`
2. Проверьте логи: `docker-compose logs -f postgres`
3. Проверьте `.env` файлы в backend и frontend
4. Читайте детальные инструкции в [SETUP.md](SETUP.md)

---

**Phase 1 Complete!** 🎉 Базовая структура готова к разработке.
