---
name: frontend
description: How to build the web app in frontend/ with Next.js (latest, App Router), TypeScript and shadcn/ui. Use when creating pages, components, forms, tables, charts or API calls in frontend/.
---

# Frontend (`frontend/`)

## Stack

- **Next.js, latest stable**, App Router, React Server Components by default.
- **TypeScript** in strict mode. No `any`; use `unknown` and narrow.
- **Tailwind CSS** and **shadcn/ui** for all UI components.
- Forms: react-hook-form + zod. Data fetching on the client: TanStack Query. Charts: Recharts (or shadcn charts).
- Package manager: pnpm (or npm, but one only, with its lockfile committed).

Create the app with `create-next-app` (TypeScript, App Router, Tailwind, ESLint), then `npx shadcn@latest init`.
Check the current Next.js docs for breaking changes before relying on older examples (for example, dynamic
route `params` are Promises in recent versions).

## shadcn/ui: one central component library

- Add components only with `npx shadcn@latest add <component>`. They live in `components/ui/` and are the
  single source of truth for buttons, inputs, dialogs, tables, cards, badges, toasts and so on.
- Never re-create a component that exists there, and never copy-paste variants into feature folders.
  Need a variant? Extend the component in `components/ui/` with `cva` variants.
- Theme tokens (colors, radius, fonts) live in one place (`app/globals.css` CSS variables). No hard-coded
  hex colors in feature code.
- Shared composed pieces (page header, data table, empty state, confirm dialog, status badge) go in
  `components/shared/` and are built from `components/ui/`.
- Feature-specific components go next to their route (`app/(app)/reports/_components/`).

## Reusable components first

Before writing any UI, look in `components/ui/` and `components/shared/` for something that already does
the job. Build pages by composing existing components, not by writing new markup.

- **Second use means extract.** The moment the same piece of UI is needed in two places, move it to
  `components/shared/` and use it in both. Do not copy it and change it slightly.
- **Small and single-purpose.** One component does one thing. A component that needs many boolean props
  (`isCompact`, `showIcon`, `isDanger`...) should become `cva` variants or be split.
- **Data in through props, events out through callbacks.** Shared components do not fetch data, call the
  API or read global state; the page does that and passes the result in. This keeps them reusable and
  easy to test.
- **Typed props.** Export a `Props` type for every shared component. Use `children` and slot props for
  content instead of passing pre-built strings of HTML.
- **No business rules in UI components.** Formatting goes through the shared `Intl` helpers; decisions
  (who may approve, what a status means) come from the backend or a helper in `lib/`.
- **Expected shared set.** Most projects need these early; build them once and reuse them everywhere:
  `PageHeader`, `DataTable` (sorting, pagination, empty state), `EmptyState`, `ErrorState`,
  `LoadingSkeleton`, `StatusBadge`, `ConfirmDialog`, `FormField` (label, control, error), `StatCard`.
- **One index.** Export shared components from `components/shared/index.ts` and list each one with a
  one-line description in `components/shared/README.md`, so the next person (or agent) finds it before
  writing a duplicate.

When an AI agent proposes a new component, ask it first: "Which existing component did you check, and why
can it not be reused or extended?"

## Structure

```
frontend/
  app/                 routes (App Router); (auth) and (app) route groups
  components/ui/       shadcn components (generated, then owned by us)
  components/shared/   reusable composed components
  lib/api.ts           typed API client (one place for base URL, credentials, errors)
  lib/schemas/         zod schemas shared by forms
  lib/utils.ts         cn() and small helpers
```

## Rules

- Every data view has loading, empty and error states. Nontechnical staff must understand every message.
- All money, quantities and dates are formatted with `Intl` helpers in one module; never format inline.
- Accessible by default: labels on inputs, keyboard navigation, visible focus, color is never the only
  signal. shadcn (Radix) components already handle most of this; do not break it.
- Responsive from 360 px wide upward; tables scroll horizontally or collapse into cards on mobile.
- The frontend never holds secrets. Only `NEXT_PUBLIC_*` values reach the browser, and those are public.
- Call the backend through `lib/api.ts` with `credentials: 'include'`; handle 401 by redirecting to sign-in.
- Permissions shown in the UI are a convenience; the backend enforces them.
- Destructive or irreversible actions (approve, release, delete) use a confirm dialog stating the effect.

## Quality

- ESLint + Prettier clean, `tsc --noEmit` clean.
- Playwright end-to-end tests for the main user workflows and for "a staff user cannot approve".
