# Architecture — BRAHMO Legal AI

## Overview

The system implements a three-layer quality model for Indian legal AI:

```
Layer 1: Raw LLM (generic)
Layer 2: Court-specific template (format + legal framework)
Layer 3: Template + firm knowledge + Indian Kanoon precedents
```

## Data Flow

```
User Query
    │
    ▼
Template Selector ──→ practice_area, document_type, court_type, template_id
    │                  (keyword rules + optional LLM classification)
    ▼
Knowledge Injector ──→ ranked nodes within 3,000 token budget
    │                  (CONSTRAINT > ANTI_PATTERN > DECISION > CLIENT_FACT)
    ▼
Indian Kanoon Search ──→ top 5 precedents (cached in Supabase)
    │
    ▼
Prompt Assembly ──→ replace {INJECTION_*} markers in template
    │
    ▼
LLM Generation (×3 levels)
    │
    ▼
Section Normalizer ──→ IPC/CrPC → BNS/BNSS post-processing
    │
    ▼
Quality Scorer ──→ objective 0–5 score per level
    │
    ▼
Three-Level Comparison UI
```

## Database Design — Unified Schema

**One set of tables for ALL practice areas.** No separate criminal/corporate schemas.

| Table | Purpose |
|-------|---------|
| `legal_templates` | All document templates (bail, quashing, NDA, NCLT, generic) |
| `knowledge_nodes` | Firm knowledge (CONSTRAINT, ANTI_PATTERN, DECISION, CLIENT_FACT) |
| `section_mappings` | IPC→BNS, CrPC→BNSS conversion rules |
| `court_formats` | Court-specific headers and closing phrases |
| `legal_matters` | Client matters for demo |
| `ik_case_cache` | Indian Kanoon search result cache |

### Scalability: Adding Family Law

```
1. INSERT INTO legal_templates (...) VALUES ('IN_FAMILY_DIVORCE', ...);
2. INSERT INTO knowledge_nodes (...) VALUES ('C-006', 'CONSTRAINT', 'family', ...);
3. INSERT INTO section_mappings (...) if needed;
4. Done — zero code changes.
```

The template selector uses keyword rules stored in code but falls back to generic template for unknown queries. Knowledge injector filters by `practice_area` automatically.

## Knowledge Injection Algorithm

### Relevance Ranking (Hybrid)

1. **Filter** by `practice_area` (criminal queries never get corporate nodes)
2. **Tag matching** — query terms vs node tags (+15 per direct tag match)
3. **Content matching** — query terms in node content (+5 each)
4. **Matter/client boost** — CLIENT_FACT nodes matching current matter (+50)
5. **Context boosts** — bail/quashing/nda/nclt keyword detection

### Token Budget (3,000 max)

Priority order ensures critical nodes are never truncated:

| Priority | Type | Truncated Last? |
|----------|------|-----------------|
| 1 | CONSTRAINT | Never |
| 2 | ANTI_PATTERN | Rarely |
| 3 | DECISION | Sometimes |
| 4 | CLIENT_FACT | First |

Within each priority tier, higher relevance scores are injected first.

### Month 12 Simulation (500 nodes)

The architecture handles scale via:

- Database indexes on `practice_area`, `node_type`, `tags` (GIN)
- Pre-filter by practice area before ranking (500 → ~50-100 candidates)
- Token budget caps output regardless of node count
- Relevance scoring ensures top 5-8 nodes from 500 are selected

## Template Selector

### Classification Methods

1. **Matter-based** (confidence 0.95) — when user selects a pre-configured matter
2. **Keyword rules** (confidence 0.5–0.95) — weighted keyword matching
3. **LLM classification** (optional) — Gemini JSON classification with keyword fallback
4. **Generic fallback** — `IN_GENERIC_FALLBACK` for unknown queries

### Surprise Test Handling

- Defamation (Section 356 BNS) → criminal bail template via keyword "defamation"
- Employment agreement → corporate NDA template via keyword "employment"
- Section 125 CrPC → normalized to Section 144 BNSS post-generation

## Quality Scoring Methodology

Objective 0–5 score based on:

| Criterion | Weight | Level 1 | Level 2 | Level 3 |
|-----------|--------|---------|---------|---------|
| Court header present | 1.0 | ✗ | ✓ | ✓ |
| Required sections | 1.0 | ✗ | ✓ | ✓ |
| Correct statutes (BNS/BNSS) | 1.0 | ✗ | ✓ | ✓ |
| No forbidden terms (IPC) | penalty | ✗ | ✓ | ✓ |
| Closing phrase | 0.5 | ✗ | ✓ | ✓ |
| Firm knowledge reflected | 2.0 | ✗ | ✗ | ✓ |
| Client-specific facts | 1.0 | ✗ | ✗ | ✓ |
| Precedents cited | 0.5 | partial | ✓ | ✓ |

Expected scores: Level 1 ≈ 2.5, Level 2 ≈ 3.5, Level 3 ≈ 4.3

## Innovation: Knowledge Capture Sketch

Future enhancement — capture lawyer edits as new knowledge nodes:

```
1. Lawyer edits Level 3 output (reorders arguments, adds precedent)
2. Diff engine compares original vs edited output
3. Extract new strategic decisions → propose new DECISION node
4. Lawyer approves → INSERT INTO knowledge_nodes
5. Future bail queries automatically benefit from captured learning
```

Tables needed: `knowledge_capture_sessions`, `knowledge_proposals` — no changes to injector logic.

## Local Fallback Mode

When Supabase/API keys are not configured:

- All data from `src/lib/data/local-data.ts`
- Mock LLM output demonstrates three-level differences
- Fallback IK cases for demo scenarios
- Full UI and architecture functional for assessment demo

## API Design

Single orchestration endpoint (`POST /api/generate`) coordinates all services. Individual endpoints exposed for testing and debugging.
