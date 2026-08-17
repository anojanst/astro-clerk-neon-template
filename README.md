# astro-clerk-neon-template

Opinionated starter for spinning up new projects fast: Astro (SSR, Vercel) +
Clerk auth + a BFF layer + Neon Postgres (Drizzle) + shadcn/ui.

## Stack

- **[Astro](https://astro.build)** - SSR (`output: 'server'`), deployed via `@astrojs/vercel`
- **[Clerk](https://clerk.com)** - auth
- **BFF pattern** - `src/pages/api/*` are the only code that talks to the database; the frontend only ever calls `/api/*`
- **[Neon](https://neon.tech) + [Drizzle ORM](https://orm.drizzle.team)** - serverless Postgres
- **[shadcn/ui](https://ui.shadcn.com) + Tailwind CSS v4** - components as React islands
- **pnpm**, ESLint + Prettier, GitHub Actions CI

## Use this template

Click **"Use this template"** on GitHub, or:

```bash
git clone https://github.com/anojanst/astro-clerk-neon-template.git my-project
cd my-project
rm -rf .git && git init
```

## Setup

```bash
pnpm install
cp .env.example .env
```

Fill in `.env`:

- `PUBLIC_CLERK_PUBLISHABLE_KEY` / `CLERK_SECRET_KEY` - from your [Clerk dashboard](https://dashboard.clerk.com)
- `DATABASE_URL` - pooled connection string from your [Neon console](https://console.neon.tech)

Then apply the schema and start the dev server:

```bash
pnpm db:generate
pnpm db:migrate
pnpm dev
```

`src/env.ts` validates all of the above at startup with zod, so a missing or
malformed env var fails fast with a clear error instead of a cryptic runtime
crash later.

## Project structure

```
src/
├── env.ts                    # zod-validated env vars - import `env` from here, not process.env
├── middleware.ts              # Clerk session middleware (auth checks happen per-route, not here)
├── layouts/
│   ├── Layout.astro
│   └── DashboardLayout.astro  # sidebar shell (nav + logout) for signed-in pages
├── components/
│   ├── ExampleCard.tsx        # shadcn components are React - mount as islands (client:load)
│   └── ui/                    # shadcn/ui components
├── lib/db/
│   ├── index.ts                # Drizzle client (Neon HTTP driver)
│   └── schema.ts               # example todos table
└── pages/
    ├── index.astro
    ├── dashboard.astro         # example protected page, wrapped in DashboardLayout
    ├── sign-in/[...slug].astro
    ├── sign-up/[...slug].astro
    ├── 404.astro / 500.astro
    └── api/                     # BFF - the only code that touches the database
        ├── health.ts
        └── todos.ts             # example: auth + zod validation + Drizzle query
```

Every new API route should follow the pattern in `src/pages/api/todos.ts`:
check identity via `locals.auth()`, validate input with zod, touch the
database only through Drizzle.

Every new protected page should follow `src/pages/dashboard.astro`: check
`Astro.locals.auth()` at the top of the frontmatter and `return
redirectToSignIn()` if unauthenticated. `@clerk/astro` v4 does auth checks
per-route rather than via middleware route matching.

## Scripts

| Command            | Action                              |
| ------------------ | ----------------------------------- |
| `pnpm dev`         | Start dev server                    |
| `pnpm build`       | Production build                    |
| `pnpm preview`     | Preview the production build        |
| `pnpm lint`        | ESLint                              |
| `pnpm format`      | Prettier (writes)                   |
| `pnpm typecheck`   | `astro check`                       |
| `pnpm db:generate` | Generate a Drizzle migration        |
| `pnpm db:migrate`  | Apply migrations                    |
| `pnpm db:push`     | Push schema directly (no migration) |
| `pnpm db:studio`   | Open Drizzle Studio                 |

## Deploying

1. Push to GitHub, import the repo into [Vercel](https://vercel.com)
2. Set the env vars from `.env.example` in the Vercel project settings

CI (`.github/workflows/ci.yml`) runs lint/typecheck/build on every push and
PR. The build step passes without secrets configured, since `src/env.ts`'s
validation only runs when a route that imports it is actually invoked
(Vercel serverless functions are lazy, so this happens on first request, not
at build time) - add the GitHub Actions secrets listed in `ci.yml` once you
want a deploy preview that actually serves auth/DB routes successfully.

## License

[MIT](LICENSE)
