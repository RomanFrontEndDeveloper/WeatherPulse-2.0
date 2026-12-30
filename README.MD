# BLOCK 1. PROJECT FOUNDATION — LESSONS 1–6

This block establishes the technical and architectural foundation of WeatherPulse 2.0. It covers software architecture, project planning, Git, Node.js, pnpm Workspaces, Turborepo, TypeScript, and code quality tools.

## 1. Software Architecture Fundamentals

**Topics:**

- Monolith.
- Modular Monolith.
- Monorepo and Multirepo.
- Software Architecture.
- Core software architecture principles.

**Result:** Understanding the project's architecture, its main components, and how they interact with each other.

## 2. Project Requirements & Planning

**Topics:**

- Requirements definition.
- Project scope.
- Functional and non-functional requirements.
- Feature planning.
- WeatherPulse architecture planning.

**Result:** Defined project requirements, scope, main functionality, and architectural direction.

## 3. Git & GitHub

**Topics:**

- Git initialization.
- GitHub repository.
- Branches.
- Commits.
- Remote repositories.
- `.gitignore`.
- Basic Git workflow.

**Result:** Created and configured the GitHub repository and established the basic version control workflow.

## 4. Node.js, pnpm & Dependencies

**Topics:**

- Node.js.
- npm and pnpm.
- `package.json`.
- Dependencies and devDependencies.
- Scripts.
- Lockfile.
- Package versions and compatibility.

**Result:** Configured the root Node.js project, installed pnpm, and learned how to manage project dependencies.

## 5. Monorepo Initialization

**Topics:**

- Project initialization.
- pnpm Workspaces.
- Root `package.json`.
- `pnpm-workspace.yaml`.
- Creating `apps` and `packages`.

**Result:** Created the initial WeatherPulse 2.0 monorepo structure with applications and shared packages.

## 6. Turborepo, TypeScript & Code Quality

**Topics:**

- `turbo.json`.
- Tasks and caching.
- Shared TypeScript configuration.
- TypeScript Strict Mode.
- ESLint.
- Prettier.
- Shared packages.
- Completing the base monorepo structure.

**Result:** Configured Turborepo, shared TypeScript settings, ESLint, Prettier, and root scripts for managing the monorepo.

---

## BLOCK 1 — FINAL RESULT

Completed the initial technical foundation of WeatherPulse 2.0:

- Monorepo architecture established.
- pnpm Workspaces configured.
- Turborepo installed and configured.
- Shared TypeScript configuration created.
- TypeScript Strict Mode enabled.
- ESLint configured.
- Prettier configured.
- Root scripts established.
- Applications and shared packages initialized.
- Git and GitHub workflow established.

**Final outcome:** A structured monorepo with pnpm, Turborepo, shared configurations, and code quality tools, ready for the next development block.

///////////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////////

WEATHERPULSE 2.0 — MASTER PROJECT & LEARNING ROADMAP

1. ГОЛОВНА МЕТА ПРОЄКТУ

Ми створюємо WeatherPulse 2.0 — повноцінний Fullstack Software Engineering Project.

Це сучасна Weather Intelligence Platform, яка стане головним навчальним і портфоліо-проєктом для розвитку до рівня Junior+ / Strong Junior Fullstack Developer із поступовим переходом до Middle.

Головна мета — не просто створити сайт погоди, а навчитися самостійно проєктувати, розробляти, тестувати, захищати, контейнеризувати та розгортати повноцінні програмні системи.

Проєкт створюємо ПОВНІСТЮ З НУЛЯ у VS Code.

Навчання відбувається послідовно: спочатку теорія, потім архітектура, практична реалізація та перевірка.

Не створюємо весь проєкт готовим кодом одразу.

2. ФУНКЦІОНАЛЬНІСТЬ WEATHERPULSE 2.0

Застосунок повинен мати:

1. Current Weather — поточна погода.
2. Weather Forecast — прогноз на 7 днів.
3. Hourly Forecast — погодинний прогноз.
4. City Search — пошук міст.
5. Search History — історія пошуків.
6. Weather Analytics — погодна аналітика.
7. Temperature Charts — графіки температури.
8. Popular Cities — популярні міста.
9. Redis Caching — кешування погодних даних.
10. BullMQ Background Jobs — фонові завдання.
11. Weather History — збереження історії в PostgreSQL.
12. Health Monitoring — перевірка стану сервісів.
13. API Security — захист API.
14. SEO — оптимізація для пошукових систем.
15. Responsive Design — адаптивний інтерфейс.

Зовнішнє джерело погодних даних: Open-Meteo.

Не додаємо авторизацію, ролі, чати, платіжну систему та адміністративну панель.

3. ТЕХНОЛОГІЧНИЙ СТЕК

Frontend

- Next.js App Router
- React
- TypeScript
- Tailwind CSS v4
- TanStack Query
- Zod
- React Hook Form
- Recharts

Backend

- Node.js
- Express
- TypeScript
- REST API
- Zod
- Pino
- Helmet
- express-rate-limit

Database

- PostgreSQL
- Prisma ORM
- SQL
- Migrations
- Transactions
- Indexes

Cache & Background Processing

- Redis
- BullMQ
- Queue
- Worker
- Job
- Retries
- Backoff
- Concurrency

Infrastructure

- Docker
- Docker Compose
- Dockerfile
- Docker Volumes
- Docker Networks
- Linux
- Bash
- SSH
- GitHub Actions
- CI/CD

Monorepo

- pnpm Workspaces
- Turborepo
- TypeScript Config
- ESLint
- Prettier
- Git
- GitHub

Testing

- Vitest
- Supertest
- React Testing Library
- Playwright
- Unit Testing
- Integration Testing
- E2E Testing

Використовуємо сумісні стабільні версії залежностей. На початку проєкту перевіряємо сумісність Node.js, pnpm, Next.js, React, Prisma та інших пакетів.

4. АРХІТЕКТУРА MONOREPO

Використовуємо pnpm Workspaces + Turborepo.

Цільова структура:

weatherpulse/
│
├── apps/
│ ├── web/
│ │ └── src/
│ │ ├── app/
│ │ ├── features/
│ │ │ ├── weather/
│ │ │ ├── search/
│ │ │ ├── history/
│ │ │ ├── analytics/
│ │ │ └── popular-cities/
│ │ ├── components/
│ │ │ ├── ui/
│ │ │ ├── layout/
│ │ │ └── shared/
│ │ ├── hooks/
│ │ ├── lib/
│ │ ├── providers/
│ │ └── styles/
│ │
│ └── api/
│ └── src/
│ ├── modules/
│ │ ├── weather/
│ │ ├── search/
│ │ ├── history/
│ │ ├── analytics/
│ │ ├── popular-cities/
│ │ └── health/
│ ├── middlewares/
│ ├── infrastructure/
│ │ ├── database/
│ │ ├── redis/
│ │ ├── queues/
│ │ ├── external-api/
│ │ └── logger/
│ ├── config/
│ ├── tests/
│ ├── app.ts
│ ├── server.ts
│ └── worker.ts
│
├── packages/
│ ├── database/
│ │ ├── prisma/
│ │ │ ├── schema.prisma
│ │ │ └── migrations/
│ │ └── seed.ts
│ ├── shared/
│ │ └── src/
│ ├── ui/
│ ├── eslint-config/
│ └── typescript-config/
│
├── infra/
│ ├── docker/
│ ├── nginx/
│ └── scripts/
│
├── .github/
│ └── workflows/
│
├── docker-compose.yml
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── turbo.json
├── package.json
├── .env.example
├── .gitignore
└── README.md

Це цільова структура, а не список папок, які потрібно створити одразу.

Папки та файли створюємо поступово, коли вони стають потрібними.

5. АРХІТЕКТУРНІ ПРАВИЛА

Використовуємо:

- Modular Monolith Architecture.
- Feature-Based Architecture.
- Monorepo Architecture.
- Controller → Service → Repository.
- Separation of Concerns.
- Shared Packages.
- Dependency Management.
- Centralized Error Handling.

Приклад Backend-модуля:

modules/weather/
├── weather.routes.ts
├── weather.controller.ts
├── weather.service.ts
├── weather.repository.ts
├── weather.schema.ts
├── weather.types.ts
└── weather.test.ts

Призначення:

- Routes — маршрути.
- Controller — HTTP-запити та відповіді.
- Service — бізнес-логіка.
- Repository — доступ до бази даних.
- Schema — Zod validation.
- Types — типізація.
- Tests — перевірки.

Не створюємо зайвих абстракцій. Структура повинна відповідати реальним потребам застосунку.

6. SYSTEM ARCHITECTURE

Загальна взаємодія:

Next.js Frontend
↓
Express REST API
↓
Middleware
↓
Controller
↓
Service
↓
Redis Cache
↓
Open-Meteo API
↓
BullMQ Queue
↓
Redis
↓
BullMQ Worker
↓
Repository
↓
Prisma
↓
PostgreSQL

Погодні дані повертаються користувачу незалежно від завершення фонового збереження історії.

Worker працює як окремий процес із кодової бази apps/api.

Використовуємо модульну архітектуру, але не мікросервіси.

7. DATABASE

Основні сутності:

City

- id
- name
- country
- latitude
- longitude
- timezone

WeatherSearch

- id
- cityId
- searchedAt
- source

WeatherSnapshot

- id
- cityId
- temperature
- humidity
- windSpeed
- recordedAt

PopularCity

- id
- cityId
- searchCount
- updatedAt

Остаточні поля, зв’язки, індекси та constraints визначаємо під час проєктування бази даних.

Вивчаємо SQL безпосередньо, не обмежуємося Prisma.

8. REDIS & BULLMQ

Redis:

- GET, SET, DEL, EXISTS, EXPIRE, TTL, INCR.
- Hashes, Lists.
- Caching.
- Cache Aside.
- Cache Invalidation.
- Rate Limiting.

BullMQ:

- Queue.
- Worker.
- Job.
- Producer.
- Consumer.
- Attempts.
- Exponential Backoff.
- Failed Jobs.
- Completed Jobs.
- Concurrency.
- Graceful Shutdown.
- Idempotency.

Реалізуємо:

- weather-history.
- weather-cleanup.

9. CYBERSECURITY

Реалізуємо та розуміємо:

- Helmet.
- CORS.
- Rate Limiting.
- Redis-backed Rate Limiting.
- Zod Validation.
- SQL Injection Protection.
- XSS Prevention.
- Payload Size Limits.
- Request Timeouts.
- External API Limits.
- Secrets Management.
- Secure Error Handling.
- Pino Logging.
- Dependency Audit.
- DoS Mitigation.

Розуміємо, що Rate Limiting сам по собі не захищає від повноцінного DDoS. Розглядаємо reverse proxy та інфраструктурний захист.

10. SEO

Реалізуємо:

- Metadata API.
- Dynamic Metadata.
- Open Graph.
- Canonical URLs.
- robots.ts.
- sitemap.ts.
- Semantic HTML.
- Structured Data.
- SSR.
- Dynamic City Pages.
- Performance Optimization.

11. TESTING

Використовуємо:

- Vitest.
- Supertest.
- React Testing Library.
- Playwright.

Тестуємо:

- Utilities.
- Services.
- Repositories.
- Controllers.
- API Routes.
- Validation.
- Redis.
- BullMQ.
- React Components.
- E2E Scenarios.
- Database Integration.
- Error Handling.

12. DOCKER & LINUX

Docker Compose повинен запускати:

- web — Next.js.
- api — Express.
- worker — BullMQ.
- postgres — PostgreSQL.
- redis — Redis.

Вивчаємо Docker:

- Images, Containers, Layers.
- Dockerfile.
- Volumes, Bind Mounts.
- Networks, Ports.
- Environment Variables.
- Healthchecks.
- Multi-stage Builds.
- Non-root Users.
- Logs та Troubleshooting.

Linux:

- Filesystem.
- Directories.
- Permissions.
- chmod, chown.
- Processes.
- ps, top, kill.
- Networking.
- curl, ss.
- SSH.
- Logs, journalctl.
- Bash Scripts.

13. CI/CD

Використовуємо GitHub Actions.

Pipeline:

1. Push / Pull Request.
2. Install Dependencies.
3. ESLint.
4. TypeScript Check.
5. Unit Tests.
6. Integration Tests.
7. Build.
8. Docker Build.
9. Publish Images.
10. Deployment.

Додатково:

- VPS.
- SSH.
- HTTPS.
- Reverse Proxy.
- Environment Variables.
- Database Migrations.
- Backups.
- Health Checks.

⸻

14. MASTER ROADMAP — 60 УРОКІВ

БЛОК 1. PROJECT FOUNDATION — УРОКИ 1–6

1. Software Architecture Fundamentals

- Monolith.
- Modular Monolith.
- Monorepo та Multirepo.
- Software Architecture.
- Основні архітектурні принципи.

2. Project Requirements & Planning

- Визначення вимог.
- Scope проєкту.
- Функціональні та нефункціональні вимоги.
- Планування функціональності.
- Архітектурне планування WeatherPulse.

3. Git & GitHub

- Git initialization.
- GitHub repository.
- Branches.
- Commits.
- Remote.
- .gitignore.
- Основний Git workflow.

4. Node.js, pnpm & Dependencies

- Node.js.
- npm та pnpm.
- package.json.
- Dependencies та devDependencies.
- Scripts.
- Lockfile.
- Версії та сумісність пакетів.

5. Monorepo Initialization

- Створення проєкту.
- pnpm Workspaces.
- Root package.json.
- pnpm-workspace.yaml.
- Створення apps та packages.

6. Turborepo, TypeScript & Code Quality

- turbo.json.
- Tasks та caching.
- Shared TypeScript configuration.
- Strict mode.
- ESLint.
- Prettier.
- Shared packages.
- Завершення базової структури monorepo.

Результат блоку: готовий monorepo з pnpm, Turborepo та спільними конфігураціями.

БЛОК 2. FRONTEND — УРОКИ 7–14

7. Next.js Initialization & App Router

- Створення apps/web.
- Next.js.
- React.
- App Router.
- Layouts та Pages.
- Loading та Error boundaries.
- Основи маршрутизації.

8. Tailwind CSS v4 & Design System

- Tailwind CSS v4.
- CSS variables.
- Design tokens.
- Responsive breakpoints.
- Typography.
- Основи дизайн-системи.

9. Frontend Architecture & Shared Components

- Feature-Based Architecture.
- Організація features.
- Shared components.
- UI components.
- Hooks.
- Providers.
- Lib.
- Принципи повторного використання.

10. Layout & Weather Dashboard

- Header.
- Navigation.
- Footer.
- Dashboard.
- Current Weather UI.
- Weather Cards.
- Loading та Skeleton states.

11. Search & Weather Forecast UI

- Search component.
- Debounce.
- Search validation.
- Hourly Forecast.
- 7-Day Forecast.
- Weather icons.
- Responsive layout.

12. Charts & Analytics UI

- Recharts.
- Temperature charts.
- Weather analytics.
- Графіки та дані.
- Підготовка UI до підключення Backend.

13. TanStack Query & API Layer

- Query Provider.
- API client.
- Queries та mutations.
- Query keys.
- Loading та error states.
- Cache на рівні клієнта.
- Підготовка інтеграції з Express.

14. SEO & Frontend Optimization

- Metadata API.
- Dynamic Metadata.
- Open Graph.
- Canonical.
- SSR.
- robots.ts.
- sitemap.ts.
- Performance.
- Accessibility та semantic HTML.

Результат блоку: готовий frontend із тестовими даними та SEO-основою.

БЛОК 3. BACKEND — УРОКИ 15–22

15. Express & TypeScript Initialization

- Express.
- TypeScript.
- Node.js backend.
- Запуск сервера.
- app.ts та server.ts.
- Environment variables.

16. REST API & Backend Architecture

- HTTP.
- REST.
- Methods.
- Status Codes.
- Request та Response.
- Feature-Based Backend.
- Модульна структура.

17. Routes, Controllers & Services

- Routes.
- Controllers.
- Services.
- Business Logic.
- Separation of Concerns.
- Передача даних між шарами.

18. Repository Pattern & Middleware

- Repository Pattern.
- Database abstraction.
- Middleware.
- Request ID.
- Logging.
- Middleware execution order.

19. Zod Validation & Error Handling

- Zod schemas.
- Request validation.
- Custom errors.
- Centralized Error Handler.
- 404 handling.
- Безпечні HTTP-відповіді.

20. External API Integration

- Open-Meteo.
- Fetch.
- Async/Await.
- API responses.
- Timeouts.
- Error handling.
- External API limitations.

21. Weather Business Logic

- Weather Service.
- City normalization.
- Weather data transformation.
- Forecast processing.
- Підготовка структури даних.

22. Frontend & Backend Integration

- Підключення Next.js до Express.
- API client.
- CORS.
- TanStack Query.
- Реальні погодні дані.
- Перевірка повного сценарію.

Результат блоку: працюючий Fullstack-застосунок із реальними погодними даними.

БЛОК 4. POSTGRESQL & PRISMA — УРОКИ 23–33

23. PostgreSQL Fundamentals & Architecture

- Database.
- Server.
- Schema.
- Roles.
- Users.
- Tables.
- Relational Database.
- Як PostgreSQL зберігає дані.

24. PostgreSQL Setup & SQL CRUD

- Docker PostgreSQL.
- Database та user.
- Connection.
- psql.
- SELECT.
- INSERT.
- UPDATE.
- DELETE.

25. SQL Data Types, Constraints & Relationships

- Data Types.
- NOT NULL.
- UNIQUE.
- CHECK.
- Primary Key.
- Foreign Key.
- One-to-One.
- One-to-Many.
- Many-to-Many.

26. SQL Queries & JOIN

- WHERE.
- LIKE.
- ORDER BY.
- LIMIT.
- INNER JOIN.
- LEFT JOIN.
- RIGHT JOIN.
- FULL JOIN.

27. SQL Aggregations, Indexes & Performance

- COUNT.
- AVG.
- SUM.
- GROUP BY.
- HAVING.
- Indexes.
- B-tree.
- EXPLAIN.
- Query optimization.

28. Transactions & Database Design

- ACID.
- COMMIT.
- ROLLBACK.
- Isolation.
- Normalization.
- ER Diagram.
- Проєктування фінальної схеми WeatherPulse.

29. Prisma Fundamentals & Setup

- ORM.
- Prisma Architecture.
- Prisma installation.
- packages/database.
- PostgreSQL connection.
- Prisma configuration.

30. Prisma Schema & Relations

- Models.
- Fields.
- Data Types.
- Relations.
- Primary Keys.
- Foreign Keys.
- Indexes.
- Constraints.

31. Prisma Migrations & Client

- Prisma Migrations.
- migrate dev.
- migrate deploy.
- Generate.
- Prisma Client.
- Seed.
- Управління змінами схеми.

32. Prisma CRUD & Queries

- Create.
- Find.
- Update.
- Delete.
- Filtering.
- Sorting.
- Pagination.
- Relations.
- Select та Include.

33. Prisma Transactions & Repository Integration

- Transactions.
- $transaction.
- Repository implementation.
- Prisma Client lifecycle.
- Database integration.
- Підключення Repository до Backend.

Результат блоку: спроєктована PostgreSQL база, Prisma ORM, migrations та повноцінний доступ до даних.

БЛОК 5. REDIS & BULLMQ — УРОКИ 34–40

34. Redis Fundamentals & Setup

- Redis Architecture.
- In-memory database.
- Key-Value.
- Redis installation через Docker.
- Redis Client.
- Підключення до Backend.

35. Redis Commands & Data Structures

- GET.
- SET.
- DEL.
- EXISTS.
- EXPIRE.
- TTL.
- INCR.
- Hashes.
- Lists.
- Практичні операції.

36. Caching Architecture & Weather Cache

- Cache-Aside.
- Cache Hit.
- Cache Miss.
- Cache Keys.
- TTL.
- Weather Caching.
- Інтеграція Redis із Weather Service.

37. Cache Invalidation & Redis Rate Limiting

- Cache Invalidation.
- Оновлення кешу.
- Redis-backed Rate Limiting.
- Ліміти запитів.
- Зберігання лічильників.
- Обробка перевищення ліміту.

38. BullMQ Fundamentals & Setup

- Queue.
- Job.
- Worker.
- Producer.
- Consumer.
- Redis connection.
- Створення першої черги.

39. Worker Architecture & Background Jobs

- Окремий Worker Process.
- Job processing.
- Attempts.
- Exponential Backoff.
- Failed Jobs.
- Completed Jobs.
- Concurrency.
- Graceful Shutdown.
- Idempotency.

40. Weather History & Cleanup Jobs

- weather-history.
- weather-cleanup.
- Додавання завдань у Queue.
- Збереження історії через Prisma.
- Очищення старих записів.
- Перевірка повторного виконання.
- Обробка помилок Worker.

Результат блоку: працюючі Redis Cache, Rate Limiting та BullMQ Background Jobs.

БЛОК 6. SECURITY & PRODUCTION QUALITY — УРОКИ 41–45

41. Web Security & HTTP Protection

- OWASP fundamentals.
- Attack Surface.
- Helmet.
- Security Headers.
- CSP.
- HTTPS.
- Безпечна конфігурація API.

42. CORS, Validation, Injection & XSS

- CORS.
- Allowed Origins.
- Zod.
- SQL Injection.
- XSS.
- Input sanitization.
- Безпечна обробка введених даних.

43. Rate Limiting, DoS & Resource Protection

- Rate Limiting.
- Redis Rate Limiting.
- Payload Size Limits.
- Request Timeouts.
- External API Limits.
- Concurrency Limits.
- Reverse Proxy.
- Розуміння DDoS protection.

44. Secrets, Logging & Error Security

- Environment variables.
- Secrets Management.
- .env та .env.example.
- Pino Logging.
- Request ID.
- Secure Error Responses.
- Відсутність секретів у логах.

45. Dependency Audit & Application Hardening

- Dependency Audit.
- pnpm audit.
- Вразливості залежностей.
- Оновлення пакетів.
- Health Monitoring.
- Readiness Checks.
- Перевірка API Security.

Результат блоку: захищений Backend із контрольованими помилками, логуванням та обмеженнями ресурсів.

БЛОК 7. TESTING — УРОКИ 46–51

46. Testing Fundamentals & Vitest

- Unit Testing.
- Integration Testing.
- E2E Testing.
- Test Pyramid.
- Vitest.
- Test Environment.
- Test configuration.

47. Unit & Service Testing

- Utilities.
- Pure Functions.
- Service Tests.
- Mocking.
- Stubs.
- Assertions.
- Error Scenarios.

48. Repository & Database Integration Testing

- Repository Tests.
- Prisma.
- PostgreSQL Test Database.
- CRUD.
- Transactions.
- Migrations.
- Test Isolation.

49. API Integration Testing

- Supertest.
- Controllers.
- Routes.
- Middleware.
- Validation.
- Error Handling.
- HTTP Status Codes.

50. Redis, BullMQ & React Testing

- Redis Tests.
- Cache Tests.
- Queue Tests.
- Worker Tests.
- React Testing Library.
- Component Testing.
- User Interaction.

51. Playwright E2E & Test Quality

- Playwright.
- Browser Testing.
- E2E Scenarios.
- Weather Search.
- Forecast Loading.
- Error Scenarios.
- Test Coverage.
- Test Quality.

Результат блоку: автоматизована система Unit, Integration та E2E тестування.

БЛОК 8. DOCKER & LINUX — УРОКИ 52–56

52. Docker Fundamentals & Dockerfile

- Images.
- Containers.
- Layers.
- Dockerfile.
- Build.
- Run.
- Ports.
- Environment Variables.
- Frontend та Backend Dockerfiles.

53. Docker Compose & Infrastructure

- Docker Compose.
- Services.
- web.
- api.
- worker.
- postgres.
- redis.
- Networks.
- Volumes.
- Service Dependencies.

54. Production Docker & Troubleshooting

- Multi-stage Builds.
- Image Optimization.
- Non-root Users.
- Healthchecks.
- Docker Logs.
- Docker Inspect.
- Docker Exec.
- Container Troubleshooting.

55. Linux & Server Fundamentals

- Filesystem.
- Directories.
- Permissions.
- chmod.
- chown.
- Processes.
- ps.
- top.
- kill.
- Networking.
- curl.
- ss.
- Logs.
- journalctl.

56. SSH, Bash & Server Administration

- SSH.
- SSH Keys.
- Remote Server.
- Bash Scripts.
- Linux Environment Variables.
- Server Processes.
- Basic Server Security.
- Практика адміністрування Linux-сервера.

Результат блоку: повністю контейнеризований застосунок та практичні навички роботи з Linux.

БЛОК 9. CI/CD & PRODUCTION DEPLOYMENT — УРОКИ 57–60

57. CI/CD Fundamentals & GitHub Actions

- CI та CD.
- GitHub Actions.
- Workflows.
- Jobs.
- Steps.
- Triggers.
- Secrets.
- Environment Variables.
- Автоматичні перевірки.

58. Complete CI Pipeline & Docker Build

- Install.
- ESLint.
- TypeScript Check.
- Unit Tests.
- Integration Tests.
- Build.
- Docker Build.
- Docker Image.
- Підготовка до публікації образів.

59. Production Deployment

- VPS.
- SSH.
- Docker Compose Production.
- Environment Variables.
- Reverse Proxy.
- Nginx.
- HTTPS.
- Database Migrations.
- PostgreSQL Backups.
- Deployment.
- Health Checks.

60. Final Production Review & Portfolio

- Перевірка всієї архітектури.
- Frontend Review.
- Backend Review.
- PostgreSQL та Prisma Review.
- Redis та BullMQ Review.
- Security Review.
- SEO Review.
- Performance Review.
- Testing Review.
- GitHub Repository.
- README.md.
- Architecture Diagram.
- Database ER Diagram.
- API Documentation.
- Docker Documentation.
- Production Deployment Guide.
- Підготовка проєкту до демонстрації роботодавцю.

Результат блоку: розгорнутий WeatherPulse 2.0, готовий до демонстрації в портфоліо.

⸻

15. ПРАВИЛА ПРОХОДЖЕННЯ КОЖНОГО УРОКУ

Кожен урок обов’язково повинен мати сім частин.

1. ТЕОРІЯ

- Що це таке?
- Для чого потрібно?
- Як працює всередині?
- Де використовується в реальних проєктах?
- Які існують альтернативи?

2. АРХІТЕКТУРА

- Де ця технологія знаходиться у WeatherPulse?
- З якими компонентами взаємодіє?
- Чому використовуємо саме таку реалізацію?

3. ПРАКТИКА У VS CODE

- У якій папці працюємо?
- Які команди виконуємо?
- Які файли створюємо?
- Для чого потрібен кожен файл?
- Як працює написаний код?

4. ПЕРЕВІРКА

- Запускаємо код.
- Перевіряємо результати.
- Аналізуємо помилки.
- Виправляємо проблеми.
- Переконуємося, що реалізація працює.

5. ЗАКРІПЛЕННЯ

- Підсумовуємо тему.
- Розглядаємо альтернативні рішення.
- Розбираємо типові питання на співбесідах.

6. GIT

- Перевіряємо git status.
- Створюємо осмислений commit.
- За необхідності працюємо з branches.

7. РЕЗУЛЬТАТ УРОКУ

- Що створено?
- Які файли змінено?
- Що працює?
- Що вивчили?
- Що залишилося?
- Який наступний урок?

16. ОБОВ’ЯЗКОВІ ПРАВИЛА НАВЧАННЯ

1. Навчати українською мовою.
1. Не давати весь проєкт готовим кодом одразу.
1. Працювати поступово, крок за кроком.
1. Пояснювати кожну важливу команду.
1. Пояснювати призначення кожного нового файла.
1. Не пропускати теоретичні основи.
1. Не переходити до наступного уроку без завершення поточного.
1. Перевіряти результати команд та коду.
1. Якщо виникла помилка — спочатку виправити її.
1. Не змінювати архітектуру без пояснення причини.
1. Не створювати зайвих файлів та абстракцій.
1. Використовувати актуальні сумісні стабільні версії.
1. Пояснювати не тільки ЯК, але й ЧОМУ реалізуємо саме так.
1. Показувати реальні професійні практики.
1. Не переходити до складніших тем, якщо фундамент не засвоєний.
1. Не перетворювати уроки на просте копіювання коду.
1. Після важливих етапів давати невеликі самостійні завдання.
1. Перевіряти розуміння матеріалу перед переходом до наступної теми.

Якщо урок великий, можна розділити його на підетапи, наприклад 34.1, 34.2. Але основну нумерацію 60 уроків не змінюємо.

17. КОНТРОЛЬ ПРОГРЕСУ

Після кожного уроку вести журнал:

WEATHERPULSE PROGRESS

- Останній завершений урок.
- Поточний урок.
- Створені файли.
- Змінені файли.
- Виконані команди.
- Що реалізовано.
- Що перевірено.
- Невирішені проблеми.
- Наступний урок.

Урок зараховується лише після практичної перевірки.

Не вважати урок завершеним лише після прочитання теорії.

Не вигадувати виконаний прогрес. Якщо немає підтвердження практичної перевірки, урок залишається незавершеним.

18. ОРІЄНТОВНИЙ ЧАС

Загальний план: 60 уроків.

Середня тривалість: 2–3 години.

Загальний час: приблизно 120–180 годин.

Рекомендований графік:

- 3 години на день.
- 6 днів на тиждень.
- Приблизно 18 годин на тиждень.

Орієнтовна тривалість: 7–10 тижнів.

За інтенсивнішого графіка можна прагнути до 1,5–2 місяців. Якщо виникають складні помилки, повторення та додаткові завдання, термін може збільшитися.

Головне — не жертвувати розумінням і якістю реалізації заради швидкого завершення.

19. ФІНАЛЬНІ ВИМОГИ

Наприкінці повинні бути:

- Повністю робочий WeatherPulse 2.0.
- Frontend.
- Backend.
- Monorepo.
- Feature-Based Architecture.
- PostgreSQL.
- Prisma.
- Redis.
- BullMQ.
- Docker.
- Docker Compose.
- Linux Deployment.
- Security.
- SEO.
- Unit Tests.
- Integration Tests.
- E2E Tests.
- GitHub Actions.
- CI/CD.
- Production Deployment.
- README.md.
- Architecture Diagram.
- Database ER Diagram.
- API Documentation.
- Docker Documentation.
- Production Deployment Guide.

Проєкт повинен бути зрозумілим іншому розробнику, мати чисту структуру, працюючий функціонал та демонструвати практичні знання Software Engineering.

20. КОМАНДИ ДЛЯ ПОЧАТКУ РОБОТИ

У новій розмові:

«Починаємо урок №1 WeatherPulse 2.0 за MASTER ROADMAP на 60 уроків».

Для продовження:

«Продовжуємо WeatherPulse 2.0. Перевір останній прогрес і починай наступний урок».

Для конкретного уроку:

«Виконуємо урок №30 WeatherPulse 2.0 за MASTER ROADMAP».

Після перерви:

«Продовжуємо WeatherPulse 2.0. Останній підтверджений завершений урок — №25. Спочатку перевір прогрес, потім починай урок №26».

Якщо вказано номер уже пройденого уроку, спочатку перевірити відповідний прогрес, а не повторювати його автоматично.

ГОЛОВНЕ ПРАВИЛО

Дотримуватися цього MASTER ROADMAP.

Не вигадувати нову структуру навчання, не переставляти уроки та не пропускати важливі етапи без обґрунтованої технічної причини.

Не додавати десятки нових уроків без необхідності. Якщо певну тему можна якісно вивчити в межах поточного уроку, не створювати для неї окремий урок.

Наша мета — не просто закінчити 60 уроків, а створити якісний Fullstack-проєкт, зрозуміти всі основні технології та отримати практичні навички, які можна впевнено продемонструвати на співбесіді.

WEATHERPULSE 2.0 — це не просто навчальний сайт погоди. Це демонстрація моїх реальних навичок Fullstack Software Engineering.
