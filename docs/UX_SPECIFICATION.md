# User Experience (UX) Specification

This document outlines the core user experience patterns, interaction design guidelines, and behavioral rules for the AI Creator Bootcamp platform. It expands on the Product Principles and Design Inspiration (Circle.so, Linear, Vercel) defined in the PRD.

## 1. Core UX Philosophy

- **Invisible Interface**: The UI should get out of the user's way. Content (courses, community posts) is the focal point.
- **Immediate Feedback**: Every user action (clicks, form submissions, course completion) must have instant visual feedback (e.g., active states, optimistic UI updates, subtle toast notifications).
- **Zero Confusion Navigation**: Navigation must be entirely predictable. The user should always know exactly where they are via Breadcrumbs and active Sidebar highlights.

## 2. Interaction Design

### A. States & Edge Cases
As per the PRD, *every* data-driven view must account for three states:
1. **Loading State**: Use skeleton loaders (`<Skeleton />`) mimicking the shape of the incoming content, rather than generic full-page spinners, to reduce perceived load time.
2. **Empty State**: Use the custom `<EmptyState />` component with a friendly, minimal icon and a clear Call-to-Action (e.g., "No posts yet. Be the first to start a discussion!").
3. **Error State**: Graceful degradation. Errors should be caught by React Error Boundaries and display a polite failure message with a "Try Again" button.

### B. Micro-interactions
- **Buttons**: Should have clear hover and active (pressed) states.
- **Transitions**: Page transitions should feel instantaneous (thanks to Next.js App Router). Modals and Drawers should animate in using Framer Motion with subtle easing (e.g., `ease-out`, `0.2s` duration).
- **Toast Notifications**: Use non-intrusive bottom-right sonner toasts for success/error messages.

## 3. Layout Patterns

### Desktop Behavior
- **Sidebar**: Fixed on the left. Active tabs are highlighted in the primary brand color with a subtle background (`bg-primary/5`).
- **Header**: Sticky at the top with a subtle backdrop blur. Breadcrumbs dynamically reflect the current URL hierarchy.

### Mobile & Tablet Behavior
- **Responsive Navigation**: The sidebar completely disappears on smaller screens, replaced by a Hamburger menu in the Header that triggers a sliding Drawer (`<Sheet />`).
- **Touch Targets**: All interactive elements (buttons, links) must have a minimum touch target size of `44x44px` on mobile.

## 4. Specific Workflows

### The "Classroom" Flow
- **Frictionless Viewing**: Transitioning between video lessons should not require a full page reload.
- **Auto-Advance**: When a video ends, the system should prompt the user to continue to the next lesson gracefully.
- **Progress Visibility**: The user's progress percentage should be persistently visible within the Course Card and the Classroom sidebar.

### The "Community" Flow
- **Inline Interactions**: Liking a post or adding a comment should happen inline without redirecting the user. Use optimistic updates to make the interaction feel instant.
- **Infinite Scroll**: The community feed should load more posts seamlessly as the user scrolls, minimizing pagination clicks.

## 5. Accessibility (A11y) Standards

To meet the strict **100 Lighthouse Accessibility score** defined in the PRD:
1. **Keyboard Navigation**: 
   - All interactive elements must be reachable via `Tab`.
   - Modals and Drawers must trap focus while open and return focus when closed.
2. **Focus Rings**:
   - Use high-contrast focus rings (`focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`).
3. **Screen Readers**:
   - Use proper ARIA labels for icon-only buttons (e.g., `<span className="sr-only">Close</span>`).
   - Use `aria-live="polite"` regions for dynamic content updates like form validation or toast notifications.
4. **Color Contrast**:
   - Ensure all text passes WCAG AA contrast ratios against its background. Muted text must not be too light in dark mode.
