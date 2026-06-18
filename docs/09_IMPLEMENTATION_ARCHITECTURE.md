# 09 - Recommended Implementation Architecture

## Prototype Architecture

```txt
Next.js App Router
TypeScript
Tailwind CSS
shadcn/ui + Radix primitives
Lucide
TanStack Query
Zod
Typed local/mock gateway
Storybook
Vitest
Playwright
```

## Production Monorepo

```txt
apps/
  customer-pwa/
  pos-kiosk/
  operator-console/
packages/
  design-tokens/
  ui-web/
  domain/
  api-client/
  machine-sdk/
  observability/
  mock-gateway/
```

## Layering

```txt
UI Components
  -> Feature Controllers
    -> Domain Services / State Machines
      -> API Client
        -> Backend Orchestrator
          -> Payment Provider / IoT Gateway
            -> Machine
```

## Boundary Rules

- UI does not import machine transport implementation
- API contracts validated with Zod
- Domain types shared across apps
- Branch capabilities fetched from backend/config
- Machine telemetry is server state
- UI local state only for ephemeral interaction

## Observability

Log:

- transactionId
- sessionId
- commandId
- machineId
- branchId
- user channel (mobile/pos/operator)
- state transition
- latency
- error code

Do not log full PII or payment secrets.

## Deployment

- Customer PWA and POS can deploy separately in production
- POS uses kiosk-mode browser and pinned release channel
- Implement health endpoint and build/version display in operator mode
- Updates must not interrupt active transaction
