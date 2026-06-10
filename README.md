# BRAHMO Legal AI — Template + Knowledge Engine

India Legal AI system demonstrating three quality levels: **Generic AI → Template Only → Template + Firm Knowledge**.

Built for the BRAHMO Full-Stack Developer Assessment (Criminal + Corporate practice areas).

## Features

- **Template Selector** — Auto-classifies natural language queries into practice area, document type, and court type (keyword + optional LLM)
- **Knowledge Injector** — Ranks and injects firm knowledge nodes with 3,000 token budget and priority ordering
- **Indian Kanoon Integration** — Real case law search with caching
- **Section Normalizer** — Converts IPC/CrPC references to BNS/BNSS in AI output
- **Three-Level Comparison** — Side-by-side demo with quality scoring
- **Unified Database** — One schema serves criminal, corporate, family, and property law

## Tech Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS 4**
- **Supabase** (PostgreSQL — optional, local fallback included)
- **Vercel AI SDK** + `@ai-sdk/google` (Gemini)
- **Indian Kanoon API**

## Quick Start

```bash
cd brahmo-india-legal
npm install
cp .env.local.example .env.local
# Edit .env.local with your API keys
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GOOGLE_GENERATIVE_AI_API_KEY` | Recommended | Google Gemini API key for LLM generation |
| `INDIAN_KANOON_API_KEY` | Recommended | Indian Kanoon API token |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional | Supabase anon key |

**Without API keys:** The system runs in demo mode with mock LLM output and fallback IK cases — sufficient for UI demo and architecture review.

### Supabase Setup (Optional)

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in SQL Editor
3. Run `supabase/seed.sql` to load knowledge nodes and matters
4. Add credentials to `.env.local`

Without Supabase, all data loads from built-in local seed (`src/lib/data/local-data.ts`).

## Demo Scenarios

| # | Matter | Template | Key Knowledge Nodes |
|---|--------|----------|---------------------|
| 1 | Rajesh Kumar — Bail | `IN_CRIMINAL_BAIL_ANTICIPATORY_HC` | C-001, AP-001, D-001, CF-002 |
| 2 | Anil Verma — FIR Quashing | `IN_CRIMINAL_FIR_QUASHING_HC` | D-008 |
| 3 | Suresh — Sessions Bail | `IN_CRIMINAL_BAIL_SESSIONS` | C-001, legal aid |
| 4 | TechCorp — NDA | `IN_CORPORATE_NDA_REVIEW` | D-005, C-004, AP-003 |
| 5 | Ravi Investments — NCLT | `IN_CORPORATE_NCLT_PETITION` | D-007, AP-003 |
| 6 | Vikram Mehta — Overlap | Both criminal + corporate | Mixed nodes |

## API Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/generate` | POST | Generate all 3 levels |
| `/api/classify-query` | POST | Classify query only |
| `/api/inject-knowledge` | POST | Run knowledge injection |
| `/api/indian-kanoon` | POST | Search Indian Kanoon |
| `/api/normalize-sections` | POST | Normalize IPC→BNS |
| `/api/matters` | GET | List demo matters |

## Architecture

See [docs/architecture.md](docs/architecture.md) for scalability design.

## Case Sources

See [docs/case_sources.md](docs/case_sources.md) for legal data provenance (required deliverable).

## Adding Family Law (Scalability Test)

1. Add template rows to `legal_templates` (or `local-data.ts`)
2. Add knowledge nodes with `practice_area: 'family'`
3. Add section mappings if needed
4. **Zero code changes** — template selector and injector are data-driven

Estimated time: 3–4 hours of data entry only.

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main demo UI
│   └── api/                  # API routes
├── components/               # React components
└── lib/
    ├── data/local-data.ts    # Seed data fallback
    ├── template-selector.ts  # Query classification
    ├── knowledge-injector.ts # Core differentiator
    ├── indian-kanoon.ts      # IK API client
    ├── section-normalizer.ts # IPC→BNS conversion
    ├── quality-scorer.ts     # Objective scoring
    └── generate.ts           # Orchestration
supabase/
├── schema.sql
└── seed.sql
docs/
├── architecture.md
└── case_sources.md
```

## License

Assessment submission — BRAHMO Legal AI Vertical, India.
# brahmo
# brahmo
# brahmo
