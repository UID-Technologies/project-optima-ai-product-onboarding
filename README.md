# Optima AI Product Onboarding

Backend service for tenant-aware onboarding of clients, schemes, products, client-specific product-code mappings, and claim configuration.

## Architecture

```text
HTTP Route -> Authentication/Authorization -> Validation -> Controller
          -> Domain Service -> Repository -> Sequelize Model -> PostgreSQL
```

Shell structure (config, middleware, common utilities, routes) follows the same conventions as `admin-service`. Domain modules are implemented incrementally.

## Main domain flow

```text
Client -> Scheme -> Product -> Claim Configuration
                    |
                    +-> Client/Source Product Mapping
```

The internal product code remains stable. Each client or source system maps its own external product identifier to the internal product record through `product_mappings`.

## Start locally

```bash
cp .env.example .env
docker compose up -d postgres
npm install
npm run db:migrate
npm run dev
```

Health endpoint:

- `GET /api/v1/onboarding/health`

## Security rules

- JWT must contain `sub`, `tenant_id`, and `permissions` claims.
- Every business query is scoped by `tenantId`.
- Never accept tenant ID directly from request payload.
- Use migrations in shared environments; do not use `sequelize.sync({ alter: true })`.

## Planned domain modules

- `clients`
- `schemes`
- `products`
- `product-mappings`
- `claim-configs`
- `onboarding-workflows`
- `approvals`
- `imports`
- `audit`
- `outbox-events`
