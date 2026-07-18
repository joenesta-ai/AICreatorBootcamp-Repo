# Architecture Overview

## Overall Architecture
AI Creator Bootcamp follows a modern monolithic architecture utilizing the Next.js App Router. The platform is designed to be highly scalable, server-rendered for SEO performance, and tightly integrated with edge-ready databases and cloud services. 

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui, Radix UI Primitives, Framer Motion
- **Database / Auth**: Supabase (PostgreSQL, Supabase SSR)
- **Video Delivery**: Bunny.net
- **Payments**: PayPal Server SDK
- **Emails**: Resend
- **Tooling**: ESLint, Prettier

## Folder Structure
```text
src/
├── app/                  # Next.js App Router (pages and layouts)
├── components/           # UI components
│   ├── layout/           # Global layouts (Sidebar, TopNav)
│   ├── shared/           # Domain-specific reusable cards and menus
│   └── ui/               # shadcn/ui base primitives
├── config/               # Environment constants and settings
├── features/             # Feature-based domain logic (Course, Community, etc.)
├── hooks/                # Custom React hooks
├── lib/                  # Utility libraries (e.g. cn)
├── providers/            # React Context providers (ThemeProvider)
├── services/             # External API wrappers (Supabase, Bunny, Resend, PayPal)
├── styles/               # Global CSS files
├── types/                # Global TypeScript definitions
└── utils/                # Helper functions
```

## Design Principles
1. **Component-First**: Build highly modular, decoupled UI components.
2. **Server-First Data Fetching**: Use React Server Components to fetch data, reducing client bundle sizes.
3. **Strict Typings**: Ensure full TypeScript coverage for all API responses and component props.
4. **Minimal Aesthetics**: A clean, premium, Circle.so-inspired aesthetic focusing on layout over decoration.

## Future Scalability Notes
- Supabase edge functions can be utilized for heavy background tasks.
- Bunny.net handles global video streaming independently of our Node backend, preserving server bandwidth.
- Feature flags should be introduced in future sprints to safely roll out beta functionality.
