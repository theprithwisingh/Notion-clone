# Keepr — Team Workspace SaaS (Notion-style)

**One place for a team to write, organize and share its docs: separate workspaces, nested pages, a block editor and instant search. Built as a production-style SaaS MVP with Next.js 16 and PostgreSQL.**

🔗 **Live demo:** https://keepr-notion-workspace-clone.vercel.app
<!-- 🎥 **2-minute walkthrough:** [Loom link] -->
<!-- 🔑 **Demo login:** demo@email.com / password -->

---

## The problem it solves

Small teams lose time hunting for information spread across Google Docs, chat threads and personal notes. Keepr gives every team its own workspace with nested pages, fast search and controlled sharing. That is the core loop behind tools like Notion and Confluence, built from scratch.

<!-- SCREENSHOTS: add images to docs/screenshots/ with these names, then remove the comment markers.
## Screenshots

| Workspace & editor | Slash-command menu |
|---|---|
| ![Workspace and editor](./docs/screenshots/workspace.png) | ![Slash-command menu](./docs/screenshots/slash-menu.png) |
| **Search (Ctrl/⌘ + K)** | **Share dialog** |
| ![Search palette](./docs/screenshots/search.png) | ![Share dialog](./docs/screenshots/share.png) |
-->

## Key features

**Accounts & sessions**
- Email + password sign-up and login. Passwords hashed with bcrypt; sessions are signed JWTs in HttpOnly cookies (7-day expiry)
- "Continue with Google" (OAuth 2.0), linked automatically to an existing account with the same email
- Protected routes: signed-out users are sent to sign-in, then returned to the page they asked for

**Workspaces**
- Create multiple organizations; the creator becomes the owner
- Switch between workspaces from a single account

**Pages & editor**
- Unlimited nested pages, shown as a collapsible tree in the sidebar, with breadcrumbs
- Block editor (Tiptap): headings, bullet / numbered / task lists, quotes, code blocks, dividers, tables, images and YouTube embeds
- Type `/` to open a slash-command menu and insert any block
- Debounced autosave, with no save button

**Finding things**
- Ctrl/⌘ + K command palette that searches page titles and content across all your workspaces
- Favorites and recently viewed pages in the sidebar
- Trash with restore, permanent delete and "empty trash"

**Sharing**
- One-click public share link for any page (random token): read-only, opens without signing in, revocable at any time

## Tech stack

| Layer | Tools |
|---|---|
| Framework | Next.js 16 (App Router, Server Components, Server Actions), React 19, TypeScript |
| UI | Tailwind CSS v4, Tiptap 3, Lucide & React Icons, Tippy.js |
| Database | PostgreSQL (Neon) with Prisma 7 and `@prisma/adapter-pg` |
| Auth | Custom JWT auth (`jose`), `bcryptjs`, Google OAuth 2.0 |
| Hosting | Vercel |

## Architecture

```mermaid
flowchart LR
  B[Browser] --> M[middleware.ts<br/>checks JWT cookie]
  M --> P[Server Components<br/>pages and layouts]
  M --> A[API routes<br/>/api/auth/*, /api/organizations]
  P --> S[Server Actions<br/>documents, sharing, trash, search]
  A --> D[(PostgreSQL<br/>via Prisma 7)]
  S --> D
  A --> G[Google OAuth]
```

- **Route groups:** `app/(marketing)` landing page · `app/(auth)` sign-in / sign-up · `app/(workspace)` the app · `app/(public)/shared/[token]` shared pages
- **Data model:** `User`, `Organization`, `Member` (with role), `Document` (self-referencing for nested pages), `Favorite`, `ViewHistory`, `DocumentShare`
- **Access control:** every workspace page and every Server Action checks the signed-in user's membership; shared pages are rendered through the editor schema so unsafe HTML is dropped

## Quick local setup

**You need:** Node.js 20+, a PostgreSQL database (a free Neon project works) and, optionally, Google OAuth credentials.

```bash
git clone https://github.com/theprithwisingh/Notion-clone.git keepr
cd keepr
npm install
cp .env.example .env      # then fill in the values below
npx prisma generate
npx prisma db push        # creates the tables in your database
npm run dev               # open http://localhost:3000
```

| Variable | Required | What it's for |
|---|---|---|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `JWT_SECRET` | Yes | Long random string used to sign session tokens |
| `NEXT_PUBLIC_APP_URL` | For Google sign-in | Your app's URL, e.g. `http://localhost:3000` |
| `GOOGLE_CLIENT_ID` | Optional | Google sign-in |
| `GOOGLE_CLIENT_SECRET` | Optional | Google sign-in |

For Google sign-in, add `http://localhost:3000/api/auth/google/callback` as an authorized redirect URI in Google Cloud Console.

## Roadmap

- [ ] Members management and workspace settings
- [ ] Guest access: invite people to a single page as Viewer or Editor
- [ ] Password reset by email
- [ ] Notifications
- [ ] AI: summarize a page, and "ask your workspace" answers grounded in your docs
- [ ] Real-time collaborative editing

## About the developer

Built by **Prithwi Singh**, a full-stack developer working with Next.js, React, Node.js and PostgreSQL.
I build MVPs, AI-powered SaaS products and API integrations for startups and small businesses.

✉️ theprithwisingh@gmail.com <!-- · 💼 Hire me on Upwork: [your Upwork profile link] -->
