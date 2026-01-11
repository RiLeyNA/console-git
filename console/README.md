# Console CAD/MDT - Migration to React + NestJS

Modern rewrite of the Console CAD/MDT system with pixel-perfect UI replication.

## Tech Stack

- **Backend**: NestJS + Prisma + PostgreSQL + Socket.IO
- **Frontend**: React 18 + Vite + TypeScript + Zustand + TanStack Query
- **Infrastructure**: Docker + Docker Compose

---

## Quick Start

### Prerequisites

- Node.js 20+ (LTS)
- Docker & Docker Compose
- Git

### 1. Clone Repository

```bash
git clone <repository-url>
cd console
```

### 2. Start Infrastructure (Docker)

```bash
# Start PostgreSQL, Redis, and PgAdmin
cd docker
docker-compose up -d

# Verify containers are running
docker-compose ps
```

**Access PgAdmin** (optional):
- URL: http://localhost:5050
- Email: `admin@console.local`
- Password: `admin`

To connect to PostgreSQL in PgAdmin:
- Host: `postgres` (or `localhost` if connecting from host machine)
- Port: `5432`
- Database: `console_db`
- Username: `console_user`
- Password: `console_pass`

### 3. Setup Backend

```bash
cd ../backend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Generate Prisma Client
npm run prisma:generate

# Run database migration
npm run prisma:migrate

# (Optional) Seed database with test data
npm run prisma:seed

# Start backend in development mode
npm run start:dev
```

Backend will be available at: **http://localhost:3000**

### 4. Setup Frontend

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Start frontend in development mode
npm run dev
```

Frontend will be available at: **http://localhost:5173**

---

## Development Workflow

### Backend Commands

```bash
# Development mode (hot reload)
npm run start:dev

# Build for production
npm run build

# Start production build
npm run start:prod

# Run Prisma Studio (DB GUI)
npm run prisma:studio

# Create new migration
npm run prisma:migrate

# Format code
npm run format

# Lint code
npm run lint
```

### Frontend Commands

```bash
# Development mode (hot reload)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Docker Commands

```bash
# Start all containers
docker-compose up -d

# Stop all containers
docker-compose down

# View logs
docker-compose logs -f

# Restart specific service
docker-compose restart postgres

# Remove all containers and volumes (⚠️ DATA LOSS)
docker-compose down -v
```

---

## Project Structure

```
console/
├── docker/
│   └── docker-compose.yml          # Infrastructure setup
├── backend/                         # NestJS Backend
│   ├── src/
│   │   ├── main.ts                 # Application entry point
│   │   ├── app.module.ts           # Root module
│   │   ├── prisma/                 # Prisma service
│   │   ├── auth/                   # Authentication (Dev bypass)
│   │   ├── users/                  # Users module
│   │   ├── situations/             # Situations/Calls module
│   │   ├── websocket/              # WebSocket gateway
│   │   └── ...                     # Other modules
│   ├── prisma/
│   │   └── schema.prisma           # Database schema
│   └── package.json
└── frontend/                        # React Frontend
    ├── src/
    │   ├── main.tsx                # Application entry point
    │   ├── App.tsx                 # Root component
    │   ├── assets/                 # Legacy CSS/Images (imported as-is)
    │   ├── components/             # React components
    │   ├── pages/                  # Page components
    │   ├── store/                  # Zustand stores
    │   ├── hooks/                  # Custom React hooks
    │   ├── services/               # API/WebSocket services
    │   └── types/                  # TypeScript types
    └── package.json
```

---

## Environment Variables

### Backend (.env)

```env
NODE_ENV=development
PORT=3000
DEV_MODE=true
DATABASE_URL="postgresql://console_user:console_pass@localhost:5432/console_db?schema=public"
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
FORUM_API_URL=https://invasion-community.net/api
WS_CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:3000
VITE_WS_URL=ws://localhost:3000
VITE_DEV_MODE=true
```

---

## Development Mode (Auth Bypass)

When `DEV_MODE=true`:

- **Backend**: Accepts requests without validating forum session tokens
- **Frontend**: Shows dev user selector dropdown (bottom-right corner)

To simulate different users:
1. Open frontend in browser
2. Select user from dev dropdown (Admin, MDT Officer, CAD Dispatcher, Civilian)
3. The app will inject appropriate headers (`x-dev-user-id`, `x-dev-role`)

---

## Database Migrations

```bash
# Create new migration
cd backend
npx prisma migrate dev --name descriptive_name

# Apply pending migrations
npx prisma migrate deploy

# Reset database (⚠️ DATA LOSS)
npx prisma migrate reset

# Open Prisma Studio (DB GUI)
npx prisma studio
```

---

## Troubleshooting

### Port Already in Use

```bash
# Check what's using port 3000 (backend)
lsof -i :3000
kill -9 <PID>

# Check what's using port 5173 (frontend)
lsof -i :5173
kill -9 <PID>

# Check what's using port 5432 (postgres)
lsof -i :5432
```

### Prisma Client Not Generated

```bash
cd backend
npm run prisma:generate
```

### Docker Containers Won't Start

```bash
# Remove all containers and volumes
cd docker
docker-compose down -v

# Rebuild and start
docker-compose up -d --build
```

### Frontend Can't Connect to Backend

1. Verify backend is running: `curl http://localhost:3000/api/health`
2. Check CORS settings in backend
3. Verify `.env` files are configured correctly

---

## Next Steps (Phase 1 Completion)

- [ ] Implement PrismaModule and PrismaService
- [ ] Create AuthModule with DevAuthGuard
- [ ] Implement basic modules (Users, Departments, Settings)
- [ ] Test database connectivity
- [ ] Verify Prisma schema migrations
- [ ] Create seed data for testing

---

## License

UNLICENSED - Internal Use Only
