# HCMUTE Website Frontend - AI Coding Guide

## Project Overview

Next.js 16.1 + React 19 university CMS frontend with Puck visual editor integration. Multi-tenant architecture supporting public pages, admin dashboard, and content editor.

## Tech Stack

- **Framework:** Next.js 16.1 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS 4 with `tw-animate-css`
- **Components:** shadcn/ui (`radix-maia` style), Magic UI, Lucide icons
- **Animation:** Framer Motion for micro-interactions and page transitions
- **Visual Editor:** `@measured/puck` for drag-and-drop page building
- **Auth:** Keycloak OAuth2 PKCE flow → Backend token exchange (`/api/auth/exchange`)

## Code Quality Standards

- **No inline comments** - code should be self-documenting with clear naming
- **No commented-out code** - remove unused code, use git for history
- **Descriptive naming** - prefer `isLoading` over `loading`, `handleSubmit` over `submit`
- **Small, focused components** - single responsibility, extract reusable logic to hooks

## Architecture & Route Groups

```
app/
├── (public)/      # Public-facing pages with Header/Footer
├── (admin)/admin/ # Admin dashboard (protected)
├── (editor)/      # Puck visual editor
├── (protected)/   # User account pages
```

## Component Organization

| Directory            | Purpose                               |
| -------------------- | ------------------------------------- |
| `components/ui/`     | shadcn/ui + Magic UI primitives       |
| `components/layout/` | `Header`, `Footer`, `Section`         |
| `components/blocks/` | Page sections (Hero, CTA, BlogList)   |
| `components/common/` | Shared: `AuthGuard`, `Drawer`, `Menu` |
| `components/admin/`  | Admin: sidebar, nav, breadcrumbs      |

## Key Conventions

### Imports

```tsx
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
```

### Styling with Theme Variables

Use oklch colors defined in `app/globals.css`:

```tsx
<div className="bg-primary text-primary-foreground" />
<div className="text-muted-foreground border-border" />
```

### Framer Motion Patterns

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
>
  {children}
</motion.div>
```

### Button Effects

```tsx
<Button effect="shine">Shine Effect</Button>
<Button effect="expandIcon" icon={ArrowRight} iconPlacement="right">
  Expand Icon
</Button>
<Button effect="gooeyRight">Gooey Effect</Button>
```

## API Integration

### Backend Configuration

- Base URL: `http://localhost:8080`
- Tenant header: `X-Tenant-ID: master | public`
- Auth: Bearer token in `Authorization` header
- Reference: `openapi.json` for endpoint signatures

### Key Endpoints

| Endpoint                  | Method | Description                       |
| ------------------------- | ------ | --------------------------------- |
| `/api/auth/exchange`      | POST   | Exchange Keycloak code for tokens |
| `/api/auth/refresh-token` | POST   | Refresh access token              |
| `/api/v1/posts`           | GET    | List published posts (public)     |
| `/api/v1/admin/posts`     | GET    | List posts with keyset pagination |
| `/api/v1/users/profile`   | GET    | Get current user profile          |

### Request Pattern

```tsx
const response = await fetch(`${API_BASE}/api/v1/posts`, {
  headers: {
    "X-Tenant-ID": "public",
    Authorization: `Bearer ${accessToken}`,
  },
});
```

## File Patterns

- **Pages:** `app/(group)/route/page.tsx`
- **Client components:** Add `"use client"` at file top
- **Types:** `types/<domain>.type.ts`
- **API logic:** `features/<domain>/api.ts`
- **Hooks:** `hooks/use-<name>.ts`
- **Stores:** `stores/<name>.store.ts`

## Development Commands

```bash
pnpm dev                              # Start dev server
pnpm build                            # Production build
pnpm dlx shadcn@latest add <name>     # Add shadcn component
```
