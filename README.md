# Peer Class Monorepo

Welcome to **Peer Class**, a modern TypeScript-based monorepo structure powered by **Turborepo** and **pnpm Workspaces**. This repository manages both our client applications and shared utility packages under a single workspace.

## 📁 Repository Structure

The project is structured as follows:

```text
peer_class/
├── apps/
│   ├── web/          # Next.js frontend application (Tailwind CSS, React Query, tRPC Client)
│   └── api/          # Express API server (tRPC Server, routes, etc.)
├── packages/
│   ├── trpc/         # Shared tRPC routers, context, and configurations
│   └── utils/        # Shared helper utilities and Zod validation schemas
├── package.json      # Root packages and workspace scripts
├── pnpm-workspace.yaml # Workspace definitions for pnpm
└── turbo.json        # Turborepo task pipeline configuration
```

### Applications (`apps/`)

- **[web](/peer_class/apps/web)**: Next.js frontend app. Communicates with the API server via `@peer-class/trpc`.
- **[api](/peer_class/apps/api)**: Node.js Express server acting as the backend API.

### Shared Packages (`packages/`)

- **[trpc](/peer_class/packages/trpc)**: Holds shared tRPC schemas, queries, mutations, and middleware definitions.
- **[utils](/peer_class/packages/utils)**: Holds shared Zod validation schemas and helpers used by both backend and frontend.

---

## 🛠️ Getting Started

### Prerequisites

Ensure you have **Node.js** and **pnpm** installed on your machine:
- Node.js (v18+ or newer)
- pnpm (v11+ recommended)

### Setup & Installation

To install all dependencies for the entire workspace:

```bash
pnpm install
```

### Local Development

To run all applications and watch for code changes in shared packages simultaneously:

```bash
pnpm dev
```

This starts:
- Next.js development server at [http://localhost:3000](http://localhost:3000)
- Express API server at [http://localhost:5000](http://localhost:5000)
- Watchers on all shared packages (`@peer-class/trpc`, `@peer-class/utils`) to automatically rebuild on modifications.

### Production Build

To build all packages and applications for production:

```bash
pnpm build
```

---

## 🔒 Environment Variables & Security

- Do **not** commit environment variables (`.env`, `.env.local`, etc.) to Git.
- A centralized root-level `.gitignore` handles ignoring all private environment configurations.
- Create a `.env` file in `apps/api/` or `apps/web/` if they require local keys, or copy `.env.example` templates if provided.

---

## 🚀 Pushing to GitHub

To push this project to GitHub for the first time, follow these steps:

1. **Create a repository** on GitHub.
2. **Add the remote origin** to your local repository:
   ```bash
   git remote add origin <your-github-repo-url>
   ```
3. **Stage and commit your changes**:
   ```bash
   git add .
   git commit -m "chore: initial monorepo structure and Git configuration"
   ```
4. **Push to the main branch**:
   ```bash
   git push -u origin main
   ```
