# Development Roadmap

## Sprint 1: Project Foundation (Completed)
- Initialized Next.js 16 with TypeScript and Tailwind CSS v4.
- Configured ESLint and Prettier.
- Set up scalable folder structure inside `src/`.
- Prepared service integrations folders (Supabase, Bunny, Resend, PayPal).
- Established basic layout provider shells.

## Sprint 2: Design System (Completed)
- Removed unnecessary fonts (Outfit) to enforce an `Inter`-only typography.
- Built a Circle.so-inspired minimal aesthetic in `globals.css` (flat shadows, no gradients).
- Installed 21 core shadcn/ui components.
- Developed custom layout components (Sidebar, TopNav).
- Developed application-specific reusable cards (Course, Lesson, Community, etc.).
- Verified successful production build.

## Planned Future Sprints
- **Sprint 3: Database & Authentication Setup**
  - Implement Supabase database schema.
  - Setup Supabase Auth with server-side session management.
  - Build Auth pages (Login, Register, Password Reset).
- **Sprint 4: Core Course Platform Integration**
  - Integrate Bunny.net for secure video streaming.
  - Build course consumption pages.
- **Sprint 5: Community Features**
  - Build community feeds and discussion threads.
- **Sprint 6: Monetization & Launch**
  - Integrate PayPal Subscription SDK.
  - Final QA and production deployment.
