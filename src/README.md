<!-- TEMPLATE ONLY — source directory placeholder. -->

# Source

| Field              | Value                    |
| ------------------ | ------------------------ |
| **Document ID**    | `DOC-SRC-0001`           |
| **Version**        | `0.1.0`                  |
| **Status**         | `Draft`                  |
| **Owner**          | `<Engineering owner>`    |
| **Last Updated**   | `<YYYY-MM-DD>`          |

---

## Purpose

Application source for the Next.js 15 App Router front end.

## Scope

Covers routing, user interface, configuration, and cross-cutting utilities.
Feature behaviour is deliberately absent: authentication, payments, voice,
Bible retrieval, prompts, and AI orchestration are all out of scope for the
current foundation.

## Structure

```text
src/
├── app/              # Routing only. No business logic.
│   ├── (marketing)/  # Public route group — Home
│   ├── (app)/        # Application route group — Chat
│   ├── layout.tsx    # Root layout, metadata, fonts, shared chrome
│   └── globals.css   # Tailwind v4 entry and design tokens
├── components/
│   ├── ui/           # shadcn/ui primitives, generated then owned in-repo
│   └── layout/       # SiteHeader, SiteFooter, Container, PageHeader
├── config/           # env.ts (validated environment), site.ts (metadata)
├── features/         # Feature-scoped modules — none implemented yet
├── hooks/            # Shared React hooks — none yet
├── lib/              # cn() helper, OpenAI client
└── types/            # Shared types — none yet
```

### Import rules

Absolute imports use the `@/*` alias, which maps to `src/*`.

- `src/app` is a routing shell. Nothing outside it may import from `@/app/*`;
  this is enforced by ESLint (`no-restricted-imports`).
- Features may depend on `@/components`, `@/lib`, `@/hooks`, and `@/config`.
- Features must not depend on each other. Promote shared code upward instead.
- Deep relative paths (`../../*`) are rejected in favour of the alias.

### Server-only boundary

`src/config/env.ts` and `src/lib/openai/` import the `server-only` package.
Importing either from a client component is a build error, so credentials
cannot reach the browser bundle by accident.

## Dependencies

| Package                    | Role                                       |
| -------------------------- | ------------------------------------------ |
| `next`, `react`, `react-dom` | Framework and runtime                    |
| `tailwindcss`              | Styling, configured CSS-first (no JS config) |
| `radix-ui`                 | Unstyled primitives behind shadcn/ui       |
| `class-variance-authority` | Component variant definitions              |
| `clsx`, `tailwind-merge`   | Class composition via `cn()`               |
| `lucide-react`             | Icon set                                   |
| `zod`                      | Environment variable validation            |
| `openai`                   | Temporary direct API access                |
| `server-only`              | Server/client boundary enforcement         |

---

## Revision History

| Version | Date           | Author     | Description       |
| ------- | -------------- | ---------- | ----------------- |
| `0.1.0` | `<YYYY-MM-DD>` | `<Author>` | Initial template. |
