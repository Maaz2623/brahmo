-- BRAHMO India Legal — Unified Schema
-- ONE set of tables for ALL practice areas (criminal, corporate, family, property)

-- Legal Templates (criminal AND corporate in one table)
CREATE TABLE IF NOT EXISTS legal_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id TEXT UNIQUE NOT NULL,
  jurisdiction TEXT NOT NULL DEFAULT 'IN',
  practice_area TEXT NOT NULL,
  document_type TEXT NOT NULL,
  court_type TEXT NOT NULL,
  display_name TEXT NOT NULL,
  system_prompt TEXT NOT NULL,
  auto_research_query TEXT NOT NULL,
  quality_checks JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Firm Knowledge Nodes (all practice areas)
CREATE TABLE IF NOT EXISTS knowledge_nodes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  node_id TEXT UNIQUE NOT NULL,
  node_type TEXT NOT NULL CHECK (node_type IN ('CONSTRAINT', 'ANTI_PATTERN', 'DECISION', 'CLIENT_FACT')),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  practice_area TEXT NOT NULL,
  tags JSONB NOT NULL DEFAULT '[]',
  client_id TEXT,
  matter_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- IPC/CrPC → BNS/BNSS Section Mappings
CREATE TABLE IF NOT EXISTS section_mappings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  old_section TEXT NOT NULL,
  new_section TEXT NOT NULL,
  old_act TEXT NOT NULL,
  new_act TEXT NOT NULL,
  UNIQUE(old_section, old_act)
);

-- Court Format Templates
CREATE TABLE IF NOT EXISTS court_formats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  court_code TEXT UNIQUE NOT NULL,
  court_name TEXT NOT NULL,
  header_template TEXT NOT NULL,
  party_format TEXT NOT NULL,
  closing_format TEXT NOT NULL
);

-- Legal Matters (demo + client matters)
CREATE TABLE IF NOT EXISTS legal_matters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  matter_id TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  client_name TEXT NOT NULL,
  practice_area TEXT NOT NULL,
  court_type TEXT NOT NULL,
  description TEXT NOT NULL,
  default_query TEXT NOT NULL,
  client_id TEXT,
  matter_ref TEXT,
  tags JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indian Kanoon Search Cache
CREATE TABLE IF NOT EXISTS ik_case_cache (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  search_query TEXT UNIQUE NOT NULL,
  results JSONB NOT NULL,
  searched_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance at scale (500+ nodes)
CREATE INDEX IF NOT EXISTS idx_knowledge_practice_area ON knowledge_nodes(practice_area);
CREATE INDEX IF NOT EXISTS idx_knowledge_node_type ON knowledge_nodes(node_type);
CREATE INDEX IF NOT EXISTS idx_knowledge_tags ON knowledge_nodes USING GIN(tags);
CREATE INDEX IF NOT EXISTS idx_knowledge_matter ON knowledge_nodes(matter_id);
CREATE INDEX IF NOT EXISTS idx_templates_practice ON legal_templates(practice_area, document_type);
CREATE INDEX IF NOT EXISTS idx_ik_cache_query ON ik_case_cache(search_query);

-- Row Level Security (allow public read for demo)
ALTER TABLE legal_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE knowledge_nodes ENABLE ROW LEVEL SECURITY;
ALTER TABLE section_mappings ENABLE ROW LEVEL SECURITY;
ALTER TABLE court_formats ENABLE ROW LEVEL SECURITY;
ALTER TABLE legal_matters ENABLE ROW LEVEL SECURITY;
ALTER TABLE ik_case_cache ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on legal_templates" ON legal_templates FOR SELECT USING (true);
CREATE POLICY "Allow public read on knowledge_nodes" ON knowledge_nodes FOR SELECT USING (true);
CREATE POLICY "Allow public read on section_mappings" ON section_mappings FOR SELECT USING (true);
CREATE POLICY "Allow public read on court_formats" ON court_formats FOR SELECT USING (true);
CREATE POLICY "Allow public read on legal_matters" ON legal_matters FOR SELECT USING (true);
CREATE POLICY "Allow public read on ik_case_cache" ON ik_case_cache FOR SELECT USING (true);
CREATE POLICY "Allow public insert on ik_case_cache" ON ik_case_cache FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update on ik_case_cache" ON ik_case_cache FOR UPDATE USING (true);
