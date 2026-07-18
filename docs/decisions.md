# Architectural Decisions Record

## Next.js App Router
**Decision**: Use Next.js App Router (v16).
**Rationale**: React Server Components provide significant performance benefits, simplified data fetching, and better SEO capabilities for a content-heavy SaaS platform.

## TypeScript
**Decision**: Enforce strict TypeScript across the entire codebase.
**Rationale**: Reduces runtime errors and improves developer experience, particularly when handling complex state and API responses from Supabase.

## Tailwind CSS v4
**Decision**: Use the latest Tailwind CSS v4.
**Rationale**: Leverages the new native CSS `@theme` variables, removing the need for `tailwind.config.ts` and heavily optimizing the CSS build pipeline.

## shadcn/ui
**Decision**: Use shadcn/ui over component libraries like MUI or Chakra.
**Rationale**: Shadcn provides unstyled, accessible radix primitives that we own and can completely customize to match our strict minimal design guidelines.

## Supabase
**Decision**: Use Supabase for Auth and Database.
**Rationale**: PostgreSQL scalability combined with real-time capabilities and seamless Next.js SSR Auth integration makes it superior to managing a custom Node.js backend for an MVP.

## Bunny.net
**Decision**: Use Bunny.net for video delivery.
**Rationale**: Exceptional cost-to-performance ratio for streaming large video files securely without hitting the primary application server bandwidth.

## PayPal
**Decision**: Use the PayPal Server SDK for subscriptions.
**Rationale**: Global reach and reliability for handling recurring billing logic, as specifically requested for the platform's payment gateway.

## Resend
**Decision**: Use Resend for transactional emails.
**Rationale**: Developer-friendly API, React Email support, and high deliverability rates compared to legacy providers.

## Circle-Inspired UI
**Decision**: Adopt a Circle.so aesthetic over Skool.
**Rationale**: Provides a premium, highly professional layout conducive to learning and high-value communities.

## Minimal Design Philosophy
**Decision**: Eliminate gradients, glassmorphism, and excessive shadows.
**Rationale**: Content is king. A minimal, high-contrast, flat UI ensures the user focuses on the educational material and community interactions rather than flashy UI elements.
