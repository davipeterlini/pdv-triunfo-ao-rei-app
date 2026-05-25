# PDV Triunfo ao Rei

Point of Sale for bookstore with integrated cafe.

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite + Tailwind CSS
- **Icons**: lucide-react
- **Auth**: Google OAuth (@react-oauth/google)
- **Testing**: Vitest + Testing Library
- **Deployment**: Docker + Cloud Run (GCP)

## Features

- Unified POS for books AND cafe items
- Multi-item cart with dynamic add/remove
- Payment methods: Cash, Credit/Debit, PIX, Gift cards
- Table & Command system for cafe
- Customer loyalty program
- Real-time order status updates
- Financial reports

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit .env with your VITE_GOOGLE_CLIENT_ID

# Start development server
npm run dev
```

### Build

```bash
npm run build
```

### Test

```bash
npm run test
npm run test:coverage
```

### Lint

```bash
npm run lint
npm run lint:fix
```

## Deployment

### GitHub Actions

The project uses GitHub Actions for CI/CD:

- `tests.yml` - Runs tests on push/PR to main or develop
- `deploy-dev.yml` - Deploys to Cloud Run dev on manual trigger or release branches
- `deploy-prd.yml` - Deploys to Cloud Run production on git tags (v*)
- `release.yml` - Full release pipeline

### Manual Deployment

```bash
# Set environment variables
export PROJECT_ID="your-project-id"
export REGION="us-west1"
export VITE_GOOGLE_CLIENT_ID="your-client-id"

# Deploy to dev
./scripts/deploy-dev.sh

# Deploy to production (requires git tag)
VERSION=0.1.0 ./scripts/deploy-prd.sh
```

## Project Structure

```
src/
├── components/
│   ├── auth/          # Login screen
│   ├── layout/        # Header, Sidebar
│   └── views/         # Main views (Home, POS, Products, etc.)
├── contexts/          # React contexts (Auth, Toast, Language)
├── services/          # Storage service
├── types.ts           # TypeScript types
└── index.tsx          # Entry point
```

## License

Private - All rights reserved