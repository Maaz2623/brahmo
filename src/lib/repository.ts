import { createClient, SupabaseClient } from "@supabase/supabase-js";
import type {
  CourtFormat,
  KnowledgeNode,
  LegalMatter,
  LegalTemplate,
  SectionMapping,
} from "./types";
import {
  COURT_FORMATS,
  KNOWLEDGE_NODES,
  LEGAL_MATTERS,
  LEGAL_TEMPLATES,
  SECTION_MAPPINGS,
} from "./data/local-data";

let supabase: SupabaseClient | null = null;

function getSupabase(): SupabaseClient | null {
  if (supabase) return supabase;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key || url.includes("your_url")) return null;
  supabase = createClient(url, key);
  return supabase;
}

export function isSupabaseConfigured(): boolean {
  return getSupabase() !== null;
}

export async function getTemplates(): Promise<LegalTemplate[]> {
  const client = getSupabase();
  if (!client) return LEGAL_TEMPLATES;
  const { data, error } = await client.from("legal_templates").select("*");
  if (error || !data?.length) return LEGAL_TEMPLATES;
  return data as LegalTemplate[];
}

export async function getTemplateById(
  templateId: string,
): Promise<LegalTemplate | undefined> {
  const templates = await getTemplates();
  return templates.find((t) => t.template_id === templateId);
}

export async function getKnowledgeNodes(
  practiceAreas?: string[],
): Promise<KnowledgeNode[]> {
  const client = getSupabase();
  if (!client) {
    if (!practiceAreas?.length) return KNOWLEDGE_NODES;
    return KNOWLEDGE_NODES.filter((n) =>
      practiceAreas.includes(n.practice_area),
    );
  }
  let query = client.from("knowledge_nodes").select("*");
  if (practiceAreas?.length) {
    query = query.in("practice_area", practiceAreas);
  }
  const { data, error } = await query;
  if (error || !data?.length) {
    if (!practiceAreas?.length) return KNOWLEDGE_NODES;
    return KNOWLEDGE_NODES.filter((n) =>
      practiceAreas.includes(n.practice_area),
    );
  }
  return (data as KnowledgeNode[]).map((n) => ({
    ...n,
    tags: Array.isArray(n.tags) ? n.tags : [],
  }));
}

export async function getSectionMappings(): Promise<SectionMapping[]> {
  const client = getSupabase();
  if (!client) return SECTION_MAPPINGS;
  const { data, error } = await client.from("section_mappings").select("*");
  if (error || !data?.length) return SECTION_MAPPINGS;
  return data as SectionMapping[];
}

export async function getCourtFormats(): Promise<CourtFormat[]> {
  const client = getSupabase();
  if (!client) return COURT_FORMATS;
  const { data, error } = await client.from("court_formats").select("*");
  if (error || !data?.length) return COURT_FORMATS;
  return data as CourtFormat[];
}

export async function getMatters(): Promise<LegalMatter[]> {
  const client = getSupabase();
  if (!client) return LEGAL_MATTERS;
  const { data, error } = await client.from("legal_matters").select("*");
  if (error || !data?.length) return LEGAL_MATTERS;
  return (data as LegalMatter[]).map((m) => ({
    ...m,
    tags: Array.isArray(m.tags) ? m.tags : [],
  }));
}

export async function getMatterById(
  matterId: string,
): Promise<LegalMatter | undefined> {
  const matters = await getMatters();
  return matters.find((m) => m.matter_id === matterId || m.id === matterId);
}

export async function cacheIKSearch(
  searchQuery: string,
  results: unknown,
): Promise<void> {
  const client = getSupabase();
  if (!client) return;
  await client.from("ik_case_cache").upsert(
    {
      search_query: searchQuery,
      results,
      searched_at: new Date().toISOString(),
    },
    { onConflict: "search_query" },
  );
}

export async function getCachedIKSearch(
  searchQuery: string,
): Promise<unknown | null> {
  const client = getSupabase();
  if (!client) return null;
  const { data } = await client
    .from("ik_case_cache")
    .select("results, searched_at")
    .eq("search_query", searchQuery)
    .single();
  if (!data) return null;
  const searchedAt = new Date(data.searched_at);
  const ageHours = (Date.now() - searchedAt.getTime()) / (1000 * 60 * 60);
  if (ageHours > 168) return null;
  return data.results;
}
