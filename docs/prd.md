# Product Requirements Document (PRD)

**Project**: AI Creator Bootcamp
**Version**: 1.0 (MVP)

## 1. Product Vision
Build a premium AI learning community that combines the simplicity of Skool with the elegance of Circle, allowing creators to learn AI through structured courses, community interaction, and monthly membership.

The product should feel like a modern SaaS application rather than a traditional LMS.

## 2. Product Goals
**Primary goals:**
- Premium user experience
- Extremely clean interface
- Fast performance
- Mobile-first responsive design
- Easy onboarding
- Simple navigation
- Scalable architecture
- Subscription-first business model

## 3. Target Audience
**Primary:**
- AI creators
- Content creators
- Freelancers
- Business owners
- Digital marketers

**Secondary:**
- Students
- Entrepreneurs
- Teams

## 4. Business Model
**Monthly Subscription**
- Monthly Membership
- Yearly Membership (Future)

**Members gain access to:**
- Community
- Classroom
- Resources
- Future updates

## 5. Product Principles
**The platform must always feel:**
- Premium
- Minimal
- Fast
- Clean
- Friendly
- Professional

**Avoid:**
- Clutter
- Too many colors
- Heavy dashboards
- Complex navigation

## 6. Design Inspiration
- **Visual Inspiration**: Circle.so, Notion, Linear
- **Community Logic**: Skool
- **Interaction Quality**: Stripe Dashboard, Vercel Dashboard

## 7. Information Architecture
Landing → Pricing → Login → Dashboard
Dashboard:
├── Home
├── Community
├── Classroom
├── Members
├── Resources
└── Settings

## 8. Application Layout
**Desktop**:
Header (Top)
Sidebar (Left) | Main Content (Right)

**Mobile**:
Header (Top)
Drawer Navigation
Content

## 9. Navigation
**Sidebar**: Home, Community, Classroom, Members, Resources, Settings
**Bottom Sidebar**: User Card, Theme Switch, Logout
**Header Left**: Breadcrumb
**Header Center**: Search
**Header Right**: Notifications, User Avatar

## 10. Home
**Purpose**: User overview
**Widgets**: Continue Learning, Latest Posts, Announcements, Upcoming Content

## 11. Community
**Feed**: Pinned Posts, Latest Posts, Comments, Likes, Image Upload
**Future**: Polls, Mentions

## 12. Classroom
Courses → Modules → Lessons → Video → Attachments → Completion → Next Lesson

## 13. Members
Search, Profile, Role, Join Date

## 14. Resources
Downloads, Templates, Prompt Packs, PDFs, Assets

## 15. Settings
Account, Profile, Notifications, Subscription, Security, Theme

## 16. Authentication
- Supabase Auth
- Google, Email, Magic Link
- **Future**: GitHub

## 17. Subscription
- PayPal
- **States**: Trial (Future), Active, Cancelled, Expired

## 18. User Roles
Guest, Member, Admin

## 19. Admin Panel
Dashboard, Members, Courses, Posts, Resources, Settings, Analytics (Future)

## 20. Design Language
- **Typography**: Inter
- **Spacing**: Generous
- **Radius**: Medium
- **Borders**: Light
- **Shadows**: Minimal
- **Animations**: Subtle

## 21. Accessibility
Keyboard Navigation, ARIA, Focus States, Color Contrast, Screen Readers

## 22. Performance Goals
- **Lighthouse**: 95+
- **SEO**: 95+
- **Accessibility**: 100
- **Performance**: 95+

## 23. Responsive Breakpoints
Mobile, Tablet, Laptop, Desktop, Ultra Wide

## 24. Empty States
Every page **must have**: Empty State, Loading State, Error State

## 25. Future Roadmap
- **Version 1.1**: Notifications, Bookmarks, Search, Tags
- **Version 1.2**: Certificates, Achievements, Gamification, Leaderboards
- **Version 2**: Events, Messaging, Mobile Apps, API, AI Assistant

## 26. Success Metrics
Monthly Subscribers, Retention, Completion Rate, Community Activity, Daily Active Users

## 27. Definition of MVP
Version 1 launches only when:
1. Authentication works.
2. Monthly subscriptions work.
3. Community works.
4. Classroom works.
5. Responsive on all devices.
6. Admin can manage content.
7. No critical bugs.
8. Production deployment is stable.
