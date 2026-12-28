# WeatherPulse 2.0 — Project Requirements

## 1. Project Overview

WeatherPulse 2.0 is a fullstack weather intelligence platform.

The application provides current weather information, weather forecasts, historical weather data and weather analytics.

The project is designed as a production-oriented portfolio project demonstrating modern fullstack software engineering practices.

## 2. Project Goals

- Build a complete fullstack application.
- Practice modern frontend and backend development.
- Implement a modular monolith architecture.
- Work with PostgreSQL, Prisma and Redis.
- Implement background processing with BullMQ.
- Apply automated testing.
- Prepare the application for production deployment.

## 3. Target Users

- Users who want to check current weather.
- Users who need hourly and daily forecasts.
- Users who want to analyze weather changes.
- Users who want to view historical weather information.

## 4. Functional Requirements

### FR-01: Current Weather

The application must display current weather information for a selected city.

### FR-02: Weather Forecast

The application must provide a 7-day weather forecast.

### FR-03: Hourly Forecast

The application must display an hourly forecast for the next 24 hours.

### FR-04: City Search

Users must be able to search for cities.

### FR-05: Search History

The application must store and display recent city searches.

### FR-06: Weather Analytics

The application must provide weather analytics and temperature charts.

### FR-07: Popular Cities

The application must display a list of popular cities.

### FR-08: Weather History

The application must store historical weather records in PostgreSQL.

### FR-09: Background Jobs

The application must process background tasks using BullMQ.

### FR-10: Health Monitoring

The backend must provide health-check endpoints.

## 5. Non-Functional Requirements

### Performance

- Weather data should load quickly.
- Redis caching should reduce unnecessary external API requests.
- Database queries should be optimized.

### Reliability

- The application should handle API errors.
- Background jobs should support retries.
- The backend should handle unexpected errors safely.

### Security

- Validate incoming data.
- Apply API rate limiting.
- Use secure HTTP headers.
- Store configuration and secrets in environment variables.

### Usability

- Responsive interface.
- Clear loading and error states.
- Simple navigation.

### Maintainability

- Modular architecture.
- Reusable components.
- Consistent TypeScript types.
- Automated tests.

## 6. Technical Requirements

### Frontend

- Next.js App Router
- React
- TypeScript
- Tailwind CSS v4
- TanStack Query
- Zod
- React Hook Form
- Recharts

### Backend

- Node.js
- Express
- TypeScript
- REST API
- Zod
- Pino
- Helmet
- express-rate-limit

### Database

- PostgreSQL
- Prisma
- SQL
- Database migrations
- Indexes and transactions

### Caching and Background Processing

- Redis
- BullMQ

### Infrastructure and DevOps

- Docker
- Docker Compose
- Linux
- Bash
- SSH
- Git
- GitHub Actions
- CI/CD

### Testing

- Vitest
- Supertest
- React Testing Library
- Playwright

### Monorepo

- pnpm Workspaces
- Turborepo

## 7. External Services

Weather data provider:

- Open-Meteo API

## 8. Architecture Requirements

The project will use:

- Modular Monolith architecture.
- Monorepo structure.
- Feature-Based Architecture.
- Separation of Concerns.
- Controller → Service → Repository pattern.
- Shared packages for reusable code.

The background worker will run as a separate process and use the same backend codebase.

## 9. Project Scope

### Included

- Current weather.
- 7-day forecast.
- 24-hour hourly forecast.
- City search.
- Search history.
- Weather analytics.
- Temperature charts.
- Popular cities.
- Redis caching.
- BullMQ background jobs.
- PostgreSQL weather history.
- Health monitoring.
- API security.
- SEO.
- Responsive design.

### Excluded

- User authentication.
- User roles and permissions.
- Chat functionality.
- Payment system.
- Admin panel.

## 10. Definition of Done

The project will be considered complete when:

- All planned core features are implemented.
- Frontend and backend communicate correctly.
- PostgreSQL stores the required data.
- Redis caching works correctly.
- BullMQ background jobs work reliably.
- Automated tests pass.
- Docker environment works.
- CI/CD pipeline is configured.
- The application is deployed to production.

## 11. Development Principles

- Follow the fixed 60-lesson roadmap.
- Build the application incrementally.
- Keep architecture modular.
- Validate data at system boundaries.
- Test important functionality.
- Verify each implementation step.
- Avoid unnecessary scope expansion.
