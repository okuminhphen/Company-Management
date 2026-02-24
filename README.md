# Company Management
Description:

Built a full-stack platform for users to post problems, discuss solutions, comment, like, and award points for resolved issues, with company-specific groups to enhance internal collaboration.
Implemented secure role-based authentication (Admin, Company Account, Member) using Google OAuth 2.0 + JWT, protected routes via Next.js middleware and NestJS Guards.
Developed multi-tenant company & user management: Admin creates companies & assigns Company Accounts; Company Accounts manage members; supported CSV import/export with background queue processing and email notifications.
Created rich post ecosystem: create/edit posts with tags & rich-text editor, comment/like, moderation (delete + notify), point system via double-tick, admin-controlled topics/tags/pinning, and full-text search.
Delivered responsive, modern UI with pixel-perfect design conversion from Figma.

Tech Stack:

Frontend: Next.js, React Query, React Hook Form + Zod, Tailwind CSS, Shadcn UI, Tiptap Editor, Google OAuth
Backend: NestJS (REST APIs), Passport JWT, Prisma
Database: PostgreSQL
Authentication & Security: Google OAuth 2.0, JWT, role-based authorization
Integrations: Cloudinary
Tools: Git, Github
