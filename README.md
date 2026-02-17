# Demo - Monorepo Fullstack Project

## Structure

```
demo/
├── packages/
│   ├── frontend/    # React + Vite
│   ├── backend/     # Express API
│   └── shared/      # Shared types/utils
└── pnpm-workspace.yaml
```

## Getting Started

```bash
# Install dependencies
pnpm install

# Run all packages in dev mode
pnpm dev

# Build all packages
pnpm build
```

## Tech Stack

- **Frontend:** React + Vite + TypeScript
- **Backend:** Express + TypeScript
- **Package Manager:** pnpm (workspace mode)
