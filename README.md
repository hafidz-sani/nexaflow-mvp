# NexaFlow - SaaS MVP Demo

A modern, production-ready SaaS demo platform built with Node.js, Express, and SQLite. Designed with Linear's dark UI aesthetic and Stripe's precision typography.

## Features

- 🔐 **Authentication System** - JWT-based auth with password hashing
- 📊 **Dashboard API** - User analytics and project management endpoints
- 💾 **SQLite Database** - Local database for users, projects, and activity logs
- 🔒 **Security** - Helmet, CORS, input validation
- 🎨 **Premium UI** - Linear-inspired dark mode + Stripe precision design
- 🚀 **Fast Performance** - Optimized API responses
- 📱 **Mobile Responsive** - Cross-device compatibility

## Technology Stack

- **Frontend**: HTML/CSS/JavaScript (Vanilla)
- **Backend**: Node.js + Express
- **Database**: SQLite
- **Auth**: JWT + bcrypt
- **Testing**: Jest + Supertest
- **Design System**: Linear Dark Theme + Precision Typography

## Development Setup

### Prerequisites

- Node.js v18+
- npm v9+

### Installation

```bash
# Clone repository
git clone https://github.com/hafidz-sani/nexaflow-mvp.git
cd nexaflow-mvp

# Install dependencies
npm install

# Create database directory
mkdir -p data

# Seed initial data
npm run seed

# Start development server
npm run dev
```

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Production build |
| `npm run dev` | Development with nodemon |
| `npm test` | Run tests |
| `npm run seed` | Seed database with demo users |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST `/api/auth/register` | Register new user |
| POST `/api/auth/login` | Login user and get JWT token |
| GET `/api/dashboard/get-dashboard` | Get dashboard stats (protected) |
| GET `/api/projects/list-projects` | List user projects (protected) |
| GET `/api/health` | Health check |

## UI Design

The frontend uses a hybrid of two premium design systems:

- **Linear Dark Mode**: Near-black canvas (#08090a), indigo-violet accents, Inter Variable typography
- **Stripe Precision**: Clean weight-300 headings, blue-tinted shadows, measured spacing

## Database Schema

- `users`: Stores user credentials and metadata
- `projects`: Project management table linked to users
- `activity_logs`: Audit trail for user actions

## Testing

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch
```

## Deployment

### Cloudflare Pages

```bash
# Build and deploy
npm run build
# Then push to GitHub for auto-deploy on Cloudflare Pages
```

## License

MIT © 2024 NexaFlow Team
