# Features

Feature-scoped modules. Each subdirectory owns one product capability and
keeps its components, hooks, and data access together rather than scattering
them across shared folders.

Expected shape:

```text
src/features/<feature>/
├── components/   # UI specific to this feature
├── hooks/        # state and behaviour specific to this feature
├── lib/          # data access and domain logic
└── types.ts      # feature-local types
```

Rules:

- A feature may import from `@/components`, `@/lib`, `@/hooks`, and `@/config`.
- A feature must not import from `@/app` — routing is a consumer of features,
  never a dependency of them.
- A feature should not import from another feature. Promote shared code to
  `@/lib` or `@/components` instead.

No features have been implemented yet.
