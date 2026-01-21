src/
├── app/
│ ├── (public)/
│ │ ├── page.tsx # Landing page (render via PageRenderer)
│ │ ├── news/
│ │ │ ├── page.tsx # News list (template / Puck later)
│ │ │ └── [slug]/page.tsx # Blog detail (custom, NOT Puck)
│ │ ├── events/
│ │ │ └── page.tsx
│ │ ├── layout.tsx # Public layout (Header/Footer)
│ │ └── not-found.tsx
│ │
│ ├── (editor)/
│ │ └── editor/
│ │ └── page.tsx # Puck editor UI
│ │
│ ├── layout.tsx # Root layout
│ └── globals.css
│
├── components/ # ✅ ALL UI LIVES HERE
│ ├── layout/ # App-level layout components
│ │ ├── Header.tsx
│ │ ├── Footer.tsx
│ │ ├── Container.tsx
│ │ ├── Section.tsx
│ │ └── Grid.tsx
│ │
│ ├── blocks/ # Page sections (Puck or not)
│ │ ├── Hero.tsx
│ │ ├── RichText.tsx
│ │ ├── BlogList.tsx # Uses feature logic
│ │ ├── CTA.tsx
│ │ └── index.ts
│ │
│ ├── templates/ # Page compositions (YOU control)
│ │ ├── LandingTemplate.tsx
│ │ ├── NewsTemplate.tsx
│ │ └── EventsTemplate.tsx
│ │
│ ├── ui/ # shadcn/ui (generated)
│ └── common/
│ ├── Spinner.tsx
│ └── EmptyState.tsx
│
├── features/ # ✅ LOGIC ONLY (NO UI)
│ ├── tenants/
│ │ ├── resolveTenant.ts # domain → tenant
│ │ └── types.ts
│ │
│ ├── news/
│ │ ├── news.service.ts # axios calls
│ │ ├── useNews.ts
│ │ └── types.ts
│ │
│ └── pages/
│ ├── page-types.ts # HOME, NEWS, EVENT...
│ ├── page-service.ts # fetch page config (json)
│ └── page-renderer.tsx # decide: template / Puck / custom
│
├── puck/ # ✅ ADAPTER LAYER (THIN)
│ ├── config.ts # Puck config
│ ├── blocks.ts # map → components/blocks
│ └── fields.ts # custom editor fields
│
├── lib/
│ ├── api-client.ts # axios instance
│ ├── env.ts
│ └── constants.ts
│
├── middleware.ts # domain → tenant
└── types/
└── global.d.ts Với folder structe này thì để ở đâu
