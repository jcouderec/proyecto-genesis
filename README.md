<!--
  TEMPLATE ONLY — replace all placeholder text (wrapped in < >) with
  project-specific content. Do not remove section headings.
-->

# Proyecto Génesis

| Field                | Value                                             |
| -------------------- | ------------------------------------------------- |
| **Document ID**      | `DOC-README-0001`                                 |
| **Version**          | `0.1.0`                                            |
| **Status**           | `Draft`                                            |
| **Owner**            | `<Owner name / team>`                              |
| **Author(s)**        | `<Author(s)>`                                      |
| **Created**          | `<YYYY-MM-DD>`                                     |
| **Last Updated**     | `<YYYY-MM-DD>`                                     |
| **Classification**   | `<Public / Internal / Confidential>`              |

---

## 1. Overview

> _One-paragraph summary of what this repository contains and the problem it solves._

## 2. Purpose

> _State the purpose of this project._

## 3. Scope

> _Describe what is in scope and out of scope for this repository._

## 4. Table of Contents

- [1. Overview](#1-overview)
- [2. Purpose](#2-purpose)
- [3. Scope](#3-scope)
- [4. Table of Contents](#4-table-of-contents)
- [5. Prerequisites](#5-prerequisites)
- [6. Installation](#6-installation)
- [7. Usage](#7-usage)
- [8. Project Structure](#8-project-structure)
- [9. Documentation](#9-documentation)
- [10. Contributing](#10-contributing)
- [11. Roadmap](#11-roadmap)
- [12. Changelog](#12-changelog)
- [13. License](#13-license)
- [14. Support](#14-support)

## 5. Prerequisites

| Requirement      | Version   | Notes                                     |
| ---------------- | --------- | ----------------------------------------- |
| Node.js          | `>=20.9`  | Pinned to `24` via [`.nvmrc`](.nvmrc).    |
| npm              | `>=10`    | Lockfile is `package-lock.json`.          |
| OpenAI API key   | —         | Required at runtime. See §6.              |

## 6. Installation

```bash
# 1. Install dependencies
npm install

# 2. Create your local environment file
cp .env.example .env.local

# 3. Add your OpenAI API key to .env.local
#    OPENAI_API_KEY=sk-...
```

Environment variables are validated at runtime by
[`src/config/env.ts`](src/config/env.ts). A missing or empty required value
raises an explicit error rather than failing later at the call site.

## 7. Usage

| Command                | Description                                        |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | Start the development server on `localhost:3000`.  |
| `npm run build`        | Produce a production build.                        |
| `npm run start`        | Serve the production build.                        |
| `npm run typecheck`    | Type-check with `tsc --noEmit`.                    |
| `npm run lint`         | Lint with ESLint.                                  |
| `npm run lint:fix`     | Lint and apply fixes.                              |
| `npm run format`       | Format with Prettier.                              |
| `npm run format:check` | Verify formatting without writing.                 |
| `npm run verify`       | Run typecheck, lint, and format check together.    |

Builds that legitimately run without secrets (container image builds,
lint-only CI jobs) may set `SKIP_ENV_VALIDATION=1` to bypass validation.
Never set it in an environment that serves traffic.

## 8. Project Structure

```text
proyecto-genesis/
├── docs/                    # Project documentation
├── scripts/                 # Repository tooling
├── src/
│   ├── app/                 # Next.js App Router — routing only
│   │   ├── (marketing)/     # Public route group (Home)
│   │   ├── (app)/           # Application route group (Chat)
│   │   ├── layout.tsx       # Root layout and shared chrome
│   │   └── globals.css      # Tailwind entry and design tokens
│   ├── components/
│   │   ├── ui/              # shadcn/ui primitives, owned in-repo
│   │   └── layout/          # Header, footer, container, page header
│   ├── config/              # Environment schema and site metadata
│   ├── features/            # Feature-scoped modules (none yet)
│   ├── hooks/               # Shared React hooks (none yet)
│   ├── lib/                 # Cross-cutting utilities and clients
│   ├── types/               # Shared types (none yet)
│   └── README.md
├── tests/                   # Automated tests (framework not yet chosen)
├── components.json          # shadcn/ui configuration
├── eslint.config.mjs        # ESLint flat configuration
├── next.config.ts           # Next.js configuration
└── tsconfig.json            # TypeScript configuration and path aliases
```

Absolute imports are configured as `@/*` → `src/*`.

## 9. Documentation

All project documentation lives in [`docs/`](docs/README.md).

## 10. Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

## 11. Roadmap

See [ROADMAP.md](ROADMAP.md).

## 12. Changelog

See [CHANGELOG.md](CHANGELOG.md).

## 13. License

See [LICENSE.md](LICENSE.md).

## 14. Support

See [SUPPORT.md](SUPPORT.md).

---

## Revision History

| Version | Date         | Author       | Description        |
| ------- | ------------ | ------------ | ------------------ |
| `0.1.0` | `<YYYY-MM-DD>` | `<Author>` | Initial template.  |
