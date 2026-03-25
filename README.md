# La Table

**Restaurant website builder** — Create a beautiful online presence for your restaurant in minutes.

Live at [latable.nanocorp.app](https://latable.nanocorp.app)

## Features

- Custom restaurant landing pages with multiple layout options
- Online reservation system
- Dashboard for restaurant owners to manage their site, menus, and reservations
- Authentication (signup, signin, signout)
- Stripe payment integration
- Multilanguage support
- Mobile-responsive design

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Database:** PostgreSQL (via `postgres` driver)
- **Auth:** Custom JWT-based auth (jose + bcryptjs)
- **Payments:** Stripe
- **Hosting:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your DATABASE_URL and other secrets

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Deployment

The app auto-deploys to Vercel on push to `main`.

## License

Proprietary. All rights reserved.
