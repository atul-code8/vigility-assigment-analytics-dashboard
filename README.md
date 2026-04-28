# Analytics Dashboard - Interactive Feature Tracking

## Overview

Brief description of the project and "the twist"

## Features

- User authentication (JWT)
- Interactive charts with filters
- Real-time feature click tracking
- Dashboard visualizes its own usage

## Tech Stack

- Backend: Node.js, Express, PostgreSQL/SQLite
- Frontend: React, Recharts, Tailwind CSS
- Auth: JWT tokens, bcrypt password hashing

## Setup & Installation

### Prerequisites

- Node.js v16+
- PostgreSQL (or SQLite for local dev)

### Backend Setup

1. Navigate to `backend/`
2. Copy `.env.example` to `.env`
3. Configure DATABASE_URL
4. Run `npm install`
5. Run `npm run seed` to populate test data
6. Start with `npm start`

### Frontend Setup

1. Navigate to `frontend/`
2. Copy `.env.example` to `.env`
3. Configure REACT_APP_API_BASE_URL
4. Run `npm install`
5. Start with `npm start`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Get JWT token

### Tracking

- `POST /api/track` - Log feature interaction

### Analytics

- `GET /api/analytics` - Get aggregated usage data

## Architecture & Design Decisions

### Database Choice

- PostgreSQL for production (reliability, scaling)
- SQLite for local development (simplicity)

### Authentication

- JWT tokens stored in localStorage
- Secure httpOnly cookies for token (optional enhancement)

### State Management

- Context API for auth
- React hooks for local component state
- Cookies for filter persistence

### API Design

- RESTful endpoints
- JWT middleware for protected routes
- Aggregation queries for analytics

## Scaling for 1M Events/Minute

### Current Bottlenecks

- Single-threaded Node.js
- Synchronous database writes
- In-memory aggregations

### Solutions for High Scale

1. **Message Queue**: Use Redis/RabbitMQ for async event processing
2. **Batch Processing**: Group writes, flush every N seconds
3. **Database Optimization**:
   - Partitioned tables by date
   - Materialized views for aggregations
   - Read replicas for analytics queries
4. **Caching**: Redis for frequently accessed aggregations
5. **Horizontal Scaling**: Multiple Node.js workers behind load balancer
6. **Time-Series DB**: InfluxDB or TimescaleDB for click events

See ARCHITECTURE.md for detailed design

## Seeding & Test Data

Run `npm run seed` in backend directory to:

- Create 10-20 test users
- Generate 50-100 feature click events
- Distribute across different dates/times
- Vary by user demographics

## Persistence & Cookies

Filters are stored in cookies and restored on page refresh:

- `analytics_filters_date`: [startDate, endDate]
- `analytics_filters_age`: ageGroup string
- `analytics_filters_gender`: gender string
