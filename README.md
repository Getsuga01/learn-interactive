# Nexus Learn — Interactive Learning Platform

> Master new skills with interactive lessons, gamified progress tracking, and a vibrant community of 50,000+ developers.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwindcss)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5.22-2D3748?logo=prisma)](https://prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-336791?logo=postgresql)](https://postgresql.org/)
[![NextAuth](https://img.shields.io/badge/NextAuth-5-purple?logo=nextauth)](https://next-auth.js.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## ✨ Features

### 🎮 Gamified Learning Experience
- **XP & Levels** — Exponential progression curve with meaningful milestones
- **Streaks & Consistency** — Daily learning streaks with motivational messages
- **50+ Achievements** — Rare, epic, and legendary badges for mastery, exploration, social, and streak categories
- **Leaderboards** — Weekly, monthly, and all-time rankings by XP, streak, and completions

### 🧠 AI-Powered Personalization
- **Adaptive Learning Paths** — GPT-4 generated curricula based on goals, background, and pace
- **Smart Recommendations** — Next lesson suggestions based on weak areas and interests
- **AI Tutor** — Instant hints, code explanations, and concept clarification 24/7
- **Progress Prediction** — Estimated completion dates and skill readiness scores

### 🎯 Interactive Content (Not Just Videos)
- **In-Browser IDE** — Write, run, and debug code directly in lessons
- **Interactive Diagrams** — Manipulate 3D models, architecture diagrams, and data visualizations
- **Live Coding Challenges** — Real-time validation with instant feedback
- **Drag-Drop Exercises** — Architecture building, algorithm tracing, component composition

### 📊 Comprehensive Progress Tracking
- **Granular Analytics** — Time spent, concept mastery, weak area identification
- **Skill Trees** — Visual dependency graphs showing prerequisites and unlockables
- **Spaced Repetition** — Optimized review scheduling for long-term retention
- **Exportable Reports** — PDF/CSV for managers, mentors, or personal records

### 👥 Social Learning
- **Study Groups** — Cohort-based learning with shared milestones
- **Peer Code Review** — Structured review workflows with rubrics
- **Mentor Matching** — Skill-based mentor-mentee pairing
- **Discord Integration** — Rich presence, notifications, and community channels

### 🏆 Verified Credentials
- **Blockchain Certificates** — Tamper-proof completion certificates on Polygon
- **Skill Badges** — Granular micro-credentials for specific competencies
- **LinkedIn Integration** — One-click profile sharing with verification
- **Employer Verification** — Public verification portal for hiring managers

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- PostgreSQL 15+ (or Docker)
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/Getsuga01/learn-interactive.git
cd learn-interactive

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env
# Edit .env with your values

# Set up database
pnpm db:generate
pnpm db:push
pnpm db:seed

# Start development server
pnpm dev
```

Visit `http://localhost:3000`

### Docker Development

```bash
# Start PostgreSQL
docker compose up -d db

# Run migrations
pnpm db:push

# Start dev server
pnpm dev
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Auth pages (signin, signup, password reset)
│   ├── (dashboard)/       # Protected dashboard routes
│   │   ├── courses/       # Course browsing & learning
│   │   ├── progress/      # Analytics & skill trees
│   │   ├── achievements/  # Gamification dashboard
│   │   ├── community/     # Study groups, mentors
│   │   └── settings/      # Preferences, account
│   ├── api/               # API routes
│   │   ├── auth/          # NextAuth endpoints
│   │   ├── courses/       # Course CRUD, enrollment
│   │   ├── progress/      # Lesson progress, XP
│   │   ├── achievements/  # Achievement unlocking
│   │   └── ai/            # Learning path generation
│   ├── globals.css        # Global styles + design tokens
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/
│   ├── ui/                # Base UI components
│   ├── course/            # Course-specific components
│   ├── dashboard/         # Dashboard widgets
│   ├── gamification/      # XP, achievements, streaks
│   ├── hero.tsx           # Landing hero
│   ├── course-grid.tsx    # Course catalog
│   ├── features.tsx       # Features section
│   ├── stats.tsx          # Platform statistics
│   ├── testimonials.tsx   # Social proof
│   ├── cta.tsx            # Call-to-action
│   ├── footer.tsx         # Site footer
│   ├── providers.tsx      # Context providers
│   └── store.ts           # Zustand stores
├── lib/
│   ├── auth.ts            # NextAuth configuration
│   ├── db.ts              # Prisma client
│   ├── utils.ts           # Utility functions
│   └── store.ts           # Client state management
└── types/                 # TypeScript types
```

## 🎮 Gamification System

### XP & Level Formula
```
Level = floor(sqrt(XP / 100)) + 1
XP for Level N = (N - 1)² × 100
```

### Achievement Categories
| Category | Description | Example |
|----------|-------------|---------|
| **Learning** | Course completions, lesson streaks | "Polyglot" - Complete 5 languages |
| **Streak** | Daily consistency | "Centurion" - 100 day streak |
| **Completion** | Milestones, 100% courses | "Perfectionist" - 10 courses 100% |
| **Social** | Mentoring, reviews, groups | "Community Pillar" - 50 reviews |
| **Mastery** | Assessment scores, projects | "Architect" - 5 system design projects |
| **Exploration** | Trying new topics | "Renaissance" - 10 different categories |

### Rarity Tiers
- **Common** (Gray) — Easy, early achievements
- **Uncommon** (Blue) — Moderate effort
- **Rare** (Purple) — Significant milestones
- **Epic** (Pink) — Major accomplishments
- **Legendary** (Gold) — Elite, rare achievements

## 🔐 Authentication & Authorization

### Roles
- **STUDENT** — Default, access to learning content
- **INSTRUCTOR** — Course creation, analytics, student management
- **ADMIN** — Full platform access, user management, analytics

### Providers
- Email/Password (with bcrypt)
- GitHub OAuth
- Google OAuth
- Extensible for more providers

## 📚 Course Structure

```
Course
├── Modules (ordered)
│   ├── Lessons (ordered)
│   │   ├── Video + Interactive Elements
│   │   ├── Code Challenges
│   │   ├── Quizzes
│   │   └── Resources (PDF, Code, Links)
│   └── Module Quiz
├── Final Project
└── Certificate
```

## 🧪 Testing

```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e

# Type checking
pnpm typecheck

# Linting
pnpm lint
```

## 📦 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
pnpm i -g vercel

# Deploy
vercel --prod
```

### Environment Variables (Production)
```env
DATABASE_URL="postgresql://..."
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="..."
GITHUB_ID="..."
GITHUB_SECRET="..."
GOOGLE_ID="..."
GOOGLE_SECRET="..."
OPENAI_API_KEY="..."
```

### Docker Production

```dockerfile
# Build
docker build -t nexus-learn .

# Run
docker run -p 3000:3000 --env-file .env.production nexus-learn
```

## 🎨 Customization

### Design Tokens
Edit `src/app/globals.css` CSS custom properties:

```css
:root {
  --primary: 220 85% 52%;
  --accent: 320 75% 55%;
  --success: 145 65% 42%;
  --background: 45 30% 97%;
  /* ... */
}
```

### Gamification Tuning
Modify `src/lib/utils.ts`:
```ts
export function calculateLevel(xp: number) {
  // Adjust curve steepness
  const level = Math.floor(Math.sqrt(xp / 100)) + 1;
  // ...
}
```

## 📚 Documentation

- [Getting Started](/docs/getting-started)
- [Course Creation](/docs/course-creation)
- [Gamification System](/docs/gamification)
- [AI Learning Paths](/docs/ai-paths)
- [Deployment Guide](/docs/deployment)
- [API Reference](/docs/api)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) — React framework
- [Prisma](https://prisma.io/) — Database ORM
- [NextAuth.js](https://next-auth.js.org/) — Authentication
- [Framer Motion](https://framer.com/motion/) — Animations
- [Recharts](https://recharts.org/) — Charts
- [Zustand](https://zustand-demo.pmnd.rs/) — State management
- [Radix UI](https://www.radix-ui.com/) — Accessible primitives
- [Tailwind CSS](https://tailwindcss.com/) — Styling

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/Getsuga01/learn-interactive/issues)
- **Discussions**: [GitHub Discussions](https://github.com/Getsuga01/learn-interactive/discussions)
- **Discord**: [Join Community](https://discord.gg/example)
- **Email**: hello@nexus-learn.dev

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/Getsuga01">Getsuga01</a>
</p>