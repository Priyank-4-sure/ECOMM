# Sri Siddhi Vinayak Services Portal

A production-ready full-stack e-commerce application built with React + TypeScript (frontend) and FastAPI (backend).

## Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+

### Development Setup

**Important:** The frontend and backend must run in **separate terminals**.

**Automated (Recommended):**
```bash
# Windows
setup.bat

# macOS/Linux
bash setup.sh
```

**Manual (Two Terminals Required):**

**Terminal 1 — Backend (port 8000):**
```bash
python -m venv venv
./venv/Scripts/activate  # or: source venv/bin/activate
pip install -r backend/requirements.txt
python backend/run.py
```

**Terminal 2 — Frontend (port 5173):**
```bash
cd frontend
npm install
npm run dev
```

The Vite dev server proxies `/api/*` requests to the backend at `http://localhost:8000`. If the backend isn't running, API calls will fail with a clear error message on the Products page.

**Docker:**
```bash
docker-compose up -d
```

Access:
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

## Project Structure

```
.
├── backend/              # FastAPI + SQLAlchemy
│   ├── app/
│   │   ├── api/         # Route handlers (auth, products, cart, orders)
│   │   ├── models.py    # Database models
│   │   ├── schemas.py   # Request/response validation
│   │   ├── auth.py      # JWT utilities
│   │   ├── database.py  # Database setup
│   │   └── main.py      # FastAPI app
│   ├── tests/
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── pytest.ini
│   └── run.py
│
├── frontend/             # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # 8 pages (Home, Products, Cart, Checkout, Login, Signup, OrderSuccess, 404)
│   │   ├── hooks/       # useAuth, useCart
│   │   ├── services/    # API clients
│   │   ├── types/       # TypeScript definitions
│   │   └── styles/      # Tailwind CSS
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   ├── .eslintrc.json
│   ├── .prettierrc
│   ├── vitest.config.ts
│   ├── Dockerfile
│   └── index.html
│
├── static/              # Assets
├── .github/workflows/   # CI/CD pipelines (GitHub Actions)
├── docker-compose.yml
├── .env.example
├── .gitignore
├── .editorconfig
├── Makefile
├── setup.sh / setup.bat
└── README.md
```

## Technology Stack

**Frontend:**
- React 18 + TypeScript
- Vite (build tool)
- React Router v6 (routing)
- Tailwind CSS (styling)
- Zustand (state management)
- Axios (HTTP client)
- Lucide React (icons)

**Backend:**
- FastAPI (web framework)
- SQLAlchemy (ORM)
- SQLite (development) / PostgreSQL-ready (production)
- Pydantic (validation)
- JWT (authentication)
- Uvicorn (ASGI server)

**Infrastructure:**
- Docker & Docker Compose
- GitHub Actions (CI/CD)
- Environment-based configuration

## Features

✅ **Authentication** - JWT-based login/signup with secure cookies
✅ **Products** - Browse and view product catalog
✅ **Shopping Cart** - Add/remove items, manage quantities
✅ **Checkout** - Place orders with shipping details
✅ **Responsive Design** - Mobile-first with Tailwind CSS
✅ **Type Safety** - Full TypeScript throughout
✅ **API Documentation** - Interactive Swagger UI at /docs
✅ **Database Seeding** - Auto-populated with sample products

## API Endpoints

**Auth:**
- `POST /api/signup` - Create account
- `POST /api/login` - Login
- `GET /api/logout` - Logout
- `GET /api/me` - Current user

**Products:**
- `GET /api/products` - List all products
- `GET /api/products/{id}` - Get product details

**Cart:**
- `GET /api/cart` - Get user's cart
- `POST /api/cart/{product_id}` - Add to cart
- `PUT /api/cart/{product_id}` - Update quantity
- `DELETE /api/cart/{product_id}` - Remove from cart

**Orders:**
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/{id}` - Get order details

## Development Commands

```bash
# Using Makefile
make install       # Install dependencies
make dev           # Start both servers
make backend       # Start backend only
make frontend      # Start frontend only
make test          # Run all tests
make lint          # Run linters
make format        # Format code
make clean         # Clean generated files
make docker-up     # Start Docker containers
make docker-down   # Stop Docker containers

# Direct commands
cd frontend && npm run type-check  # TypeScript check
cd frontend && npm run lint        # ESLint
npm run format                     # Prettier
pytest backend/tests -v            # Run backend tests
```

## Environment Variables

Create `.env` file in root (git ignores it):

```env
ENVIRONMENT=development
DEBUG=true
PORT=8000
DATABASE_URL=sqlite:///./db.sqlite3
SECRET_KEY=your-secret-key-change-in-production
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,http://localhost:8000
```

## Deployment

**Docker:**
```bash
docker-compose up -d
```

**Production:**
```bash
cd frontend && npm run build
gunicorn backend.app.main:app --workers 4
```

## Testing

```bash
# Backend
pytest backend/tests -v
pytest backend/tests --cov=backend/app

# Frontend
npm run test
npm run test:ui
```

## Code Quality

**Frontend:**
- ESLint for linting
- Prettier for formatting
- TypeScript strict mode
- Vitest for testing

**Backend:**
- Flake8 for linting
- Black for formatting
- Pytest for testing

## Security

✅ JWT-based authentication
✅ Password hashing with bcrypt
✅ CORS protection
✅ Environment-based secrets
✅ SQL injection protection (SQLAlchemy)
✅ Input validation (Pydantic)
✅ HttpOnly cookies for tokens

## Database

**Development:** SQLite (auto-created)
**Production:** PostgreSQL-ready

To reset database:
```bash
rm db.sqlite3
python backend/run.py  # Recreates and seeds
```

## Troubleshooting

**Port already in use:**
```bash
PORT=8001 python backend/run.py
cd frontend && npm run dev -- --port 5174
```

**Dependencies issues:**
```bash
# Frontend
cd frontend && rm -rf node_modules package-lock.json
npm install

# Backend
deactivate && rm -rf venv
python -m venv venv && pip install -r backend/requirements.txt
```

**Database locked:**
```bash
rm db.sqlite3
python backend/run.py
```

## Performance Tips

- Frontend: Use React DevTools to check re-renders
- Backend: Check slow queries with SQL logging
- Use database indexes on frequently queried columns
- Lazy load routes and components

## Git Workflow

```bash
# Format before commit
make format
make lint

# Commit
git add .
git commit -m "feat: your feature"

# Push (only ~300 KB!)
git push origin feature/your-feature
```

## Production Checklist

- [ ] Change SECRET_KEY
- [ ] Set DATABASE_URL for production
- [ ] Configure CORS_ORIGINS
- [ ] Enable HTTPS
- [ ] Setup monitoring/logging
- [ ] Configure backups
- [ ] Setup rate limiting

## Support & Documentation

- API docs: http://localhost:8000/docs (when running)
- React: https://react.dev
- FastAPI: https://fastapi.tiangolo.com
- TypeScript: https://www.typescriptlang.org
- Tailwind: https://tailwindcss.com

## License

Proprietary - Sri Siddhi Vinayak Services

---

**Status:** Production-Ready ✅
**Last Updated:** 2026-10-31
