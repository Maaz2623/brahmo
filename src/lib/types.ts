export type PracticeArea =
  | "criminal"
  | "corporate"
  | "family"
  | "property"
  | "general";

export type NodeType =
  | "CONSTRAINT"
  | "ANTI_PATTERN"
  | "DECISION"
  | "CLIENT_FACT";

export type DocumentType =
  | "anticipatory_bail"
  | "fir_quashing"
  | "sessions_bail"
  | "nda_review"
  | "nclt_petition"
  | "generic";

export type CourtType =
  | "high_court"
  | "sessions_court"
  | "tribunal"
  | "na";

export interface LegalTemplate {
  id: string;
  template_id: string;
  jurisdiction: string;
  practice_area: PracticeArea;
  document_type: DocumentType;
  court_type: CourtType;
  display_name: string;
  system_prompt: string;
  auto_research_query: string;
  quality_checks: QualityChecks;
}

export interface QualityChecks {
  required_header?: string;
  required_sections?: string[];
  required_statutes?: string[];
  closing_phrase?: string;
  forbidden_terms?: string[];
}

export interface KnowledgeNode {
  id: string;
  node_id: string;
  node_type: NodeType;
  title: string;
  content: string;
  practice_area: PracticeArea;
  tags: string[];
  client_id?: string | null;
  matter_id?: string | null;
}

export interface SectionMapping {
  id: string;
  old_section: string;
  new_section: string;
  old_act: string;
  new_act: string;
}

export interface CourtFormat {
  id: string;
  court_code: string;
  court_name: string;
  header_template: string;
  party_format: string;
  closing_format: string;
}

export interface LegalMatter {
  id: string;
  matter_id: string;
  title: string;
  client_name: string;
  practice_area: PracticeArea | "criminal+corporate";
  court_type: CourtType;
  description: string;
  default_query: string;
  client_id?: string;
  matter_ref?: string;
  tags: string[];
}

export interface IKCase {
  docid: number;
  title: string;
  headline: string;
  citation?: string;
  court?: string;
  date?: string;
  numcites?: number;
  publishdate?: string;
}

export interface IKSearchResult {
  docs: IKCase[];
  found: number;
  search_query: string;
  from_cache: boolean;
}

export interface ClassificationResult {
  practice_area: PracticeArea | PracticeArea[];
  document_type: DocumentType;
  court_type: CourtType;
  template_id: string;
  confidence: number;
  method: "llm" | "keyword" | "matter";
  reasoning?: string;
}

export interface InjectedNode {
  node: KnowledgeNode;
  relevance_score: number;
  token_count: number;
  injection_reason: string;
}

export interface InjectionResult {
  constraints: string;
  anti_patterns: string;
  decisions: string;
  client_facts: string;
  injected_nodes: InjectedNode[];
  token_used: number;
  token_budget: number;
  truncated: string[];
}

export interface NormalizationResult {
  text: string;
  replacements: Array<{ from: string; to: string }>;
}

export interface QualityScoreResult {
  score: number;
  max_score: number;
  breakdown: Record<string, number>;
  details: string[];
}

export interface GenerationLevel {
  level: 1 | 2 | 3;
  label: string;
  output: string;
  quality: QualityScoreResult;
}

export interface GenerateResponse {
  classification: ClassificationResult;
  template: LegalTemplate;
  injection: InjectionResult | null;
  ik_research: IKSearchResult;
  levels: GenerationLevel[];
  normalization: NormalizationResult[];
  matter?: LegalMatter;
}
