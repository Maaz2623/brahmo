import type {
  ClassificationResult,
  CourtType,
  DocumentType,
  LegalMatter,
  LegalTemplate,
  PracticeArea,
} from "./types";
import { getTemplates } from "./repository";

const KEYWORD_RULES: Array<{
  keywords: string[];
  practice_area: PracticeArea;
  document_type: DocumentType;
  court_type: CourtType;
  template_id: string;
  weight: number;
}> = [
  {
    keywords: ["anticipatory bail", "anticipatory", "pre-arrest bail", "section 482 bnss", "section 482"],
    practice_area: "criminal",
    document_type: "anticipatory_bail",
    court_type: "high_court",
    template_id: "IN_CRIMINAL_BAIL_ANTICIPATORY_HC",
    weight: 10,
  },
  {
    keywords: ["fir quash", "quash fir", "quashing", "section 528", "inherent power"],
    practice_area: "criminal",
    document_type: "fir_quashing",
    court_type: "high_court",
    template_id: "IN_CRIMINAL_FIR_QUASHING_HC",
    weight: 10,
  },
  {
    keywords: ["sessions court", "patiala house", "legal aid", "regular bail", "section 480"],
    practice_area: "criminal",
    document_type: "sessions_bail",
    court_type: "sessions_court",
    template_id: "IN_CRIMINAL_BAIL_SESSIONS",
    weight: 9,
  },
  {
    keywords: ["bail", "bns", "ipc", "criminal", "fir", "accused", "arrest"],
    practice_area: "criminal",
    document_type: "anticipatory_bail",
    court_type: "high_court",
    template_id: "IN_CRIMINAL_BAIL_ANTICIPATORY_HC",
    weight: 5,
  },
  {
    keywords: ["nda", "non-disclosure", "confidentiality agreement", "trade secret"],
    practice_area: "corporate",
    document_type: "nda_review",
    court_type: "na",
    template_id: "IN_CORPORATE_NDA_REVIEW",
    weight: 10,
  },
  {
    keywords: ["nclt", "section 241", "oppression", "mismanagement", "shareholder"],
    practice_area: "corporate",
    document_type: "nclt_petition",
    court_type: "tribunal",
    template_id: "IN_CORPORATE_NCLT_PETITION",
    weight: 10,
  },
  {
    keywords: ["employment agreement", "employment contract", "offer letter"],
    practice_area: "corporate",
    document_type: "nda_review",
    court_type: "na",
    template_id: "IN_CORPORATE_NDA_REVIEW",
    weight: 7,
  },
  {
    keywords: ["defamation", "section 356", "section 499"],
    practice_area: "criminal",
    document_type: "anticipatory_bail",
    court_type: "high_court",
    template_id: "IN_CRIMINAL_BAIL_ANTICIPATORY_HC",
    weight: 6,
  },
  {
    keywords: ["maintenance", "section 125", "section 144", "divorce", "family"],
    practice_area: "family",
    document_type: "generic",
    court_type: "na",
    template_id: "IN_GENERIC_FALLBACK",
    weight: 8,
  },
  {
    keywords: ["rera", "property", "possession delay"],
    practice_area: "property",
    document_type: "generic",
    court_type: "na",
    template_id: "IN_GENERIC_FALLBACK",
    weight: 8,
  },
  {
    keywords: ["corporate", "companies act", "contract", "startup"],
    practice_area: "corporate",
    document_type: "generic",
    court_type: "na",
    template_id: "IN_GENERIC_FALLBACK",
    weight: 4,
  },
];

function scoreKeywords(query: string): ClassificationResult {
  const q = query.toLowerCase();
  const scores = new Map<
    string,
    { rule: (typeof KEYWORD_RULES)[0]; score: number }
  >();

  for (const rule of KEYWORD_RULES) {
    let matchCount = 0;
    for (const kw of rule.keywords) {
      if (q.includes(kw)) matchCount++;
    }
    if (matchCount > 0) {
      const total = matchCount * rule.weight;
      const existing = scores.get(rule.template_id);
      if (!existing || total > existing.score) {
        scores.set(rule.template_id, { rule, score: total });
      }
    }
  }

  const hasCriminal =
    q.includes("bail") ||
    q.includes("criminal") ||
    q.includes("fir") ||
    q.includes("bns") ||
    q.includes("accused");
  const hasCorporate =
    q.includes("nclt") ||
    q.includes("nda") ||
    q.includes("companies act") ||
    q.includes("shareholder") ||
    q.includes("corporate");

  if (hasCriminal && hasCorporate) {
    return {
      practice_area: ["criminal", "corporate"],
      document_type: "anticipatory_bail",
      court_type: "high_court",
      template_id: "IN_CRIMINAL_BAIL_ANTICIPATORY_HC",
      confidence: 0.85,
      method: "keyword",
      reasoning: "Overlap query detected — criminal + corporate",
    };
  }

  const best = [...scores.values()].sort((a, b) => b.score - a.score)[0];
  if (best) {
    return {
      practice_area: best.rule.practice_area,
      document_type: best.rule.document_type,
      court_type: best.rule.court_type,
      template_id: best.rule.template_id,
      confidence: Math.min(0.95, 0.5 + best.score * 0.05),
      method: "keyword",
      reasoning: `Matched keywords for ${best.rule.template_id}`,
    };
  }

  return {
    practice_area: "general",
    document_type: "generic",
    court_type: "na",
    template_id: "IN_GENERIC_FALLBACK",
    confidence: 0.3,
    method: "keyword",
    reasoning: "No specific template matched — using generic fallback",
  };
}

export async function classifyQuery(
  query: string,
  matter?: LegalMatter | null,
): Promise<ClassificationResult & { template?: LegalTemplate }> {
  if (matter) {
    const templates = await getTemplates();
    let templateId = "IN_GENERIC_FALLBACK";

    if (matter.practice_area === "criminal+corporate") {
      return {
        practice_area: ["criminal", "corporate"],
        document_type: "anticipatory_bail",
        court_type: matter.court_type,
        template_id: "IN_CRIMINAL_BAIL_ANTICIPATORY_HC",
        confidence: 0.95,
        method: "matter",
        reasoning: "Overlap matter pre-configured",
        template: templates.find(
          (t) => t.template_id === "IN_CRIMINAL_BAIL_ANTICIPATORY_HC",
        ),
      };
    }

    if (matter.tags.includes("quashing")) {
      templateId = "IN_CRIMINAL_FIR_QUASHING_HC";
    } else if (matter.tags.includes("sessions")) {
      templateId = "IN_CRIMINAL_BAIL_SESSIONS";
    } else if (matter.tags.includes("nda")) {
      templateId = "IN_CORPORATE_NDA_REVIEW";
    } else if (matter.tags.includes("nclt")) {
      templateId = "IN_CORPORATE_NCLT_PETITION";
    } else if (matter.practice_area === "criminal") {
      templateId = "IN_CRIMINAL_BAIL_ANTICIPATORY_HC";
    } else if (matter.practice_area === "corporate") {
      templateId = "IN_CORPORATE_NDA_REVIEW";
    }

    const template = templates.find((t) => t.template_id === templateId);
    return {
      practice_area: matter.practice_area as PracticeArea,
      document_type: (template?.document_type ?? "generic") as DocumentType,
      court_type: matter.court_type,
      template_id: templateId,
      confidence: 0.95,
      method: "matter",
      reasoning: `Matter "${matter.title}" mapped to ${templateId}`,
      template,
    };
  }

  const keywordResult = scoreKeywords(query);
  const templates = await getTemplates();
  const template = templates.find(
    (t) => t.template_id === keywordResult.template_id,
  );
  return { ...keywordResult, template };
}

export async function classifyWithLLM(
  query: string,
  llmClassify: (prompt: string) => Promise<string>,
): Promise<ClassificationResult> {
  const keywordFallback = scoreKeywords(query);

  try {
    const prompt = `Classify this Indian legal query. Return ONLY valid JSON with no markdown:
{
  "practice_area": "criminal" | "corporate" | "family" | "property" | "general" | ["criminal", "corporate"],
  "document_type": "anticipatory_bail" | "fir_quashing" | "sessions_bail" | "nda_review" | "nclt_petition" | "generic",
  "court_type": "high_court" | "sessions_court" | "tribunal" | "na",
  "template_id": one of IN_CRIMINAL_BAIL_ANTICIPATORY_HC, IN_CRIMINAL_FIR_QUASHING_HC, IN_CRIMINAL_BAIL_SESSIONS, IN_CORPORATE_NDA_REVIEW, IN_CORPORATE_NCLT_PETITION, IN_GENERIC_FALLBACK,
  "confidence": 0.0-1.0,
  "reasoning": "brief explanation"
}

Query: "${query}"`;

    const response = await llmClassify(prompt);
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]) as ClassificationResult;
      if (parsed.template_id && parsed.confidence > 0.5) {
        return { ...parsed, method: "llm" };
      }
    }
  } catch {
    // fall through to keyword
  }

  return keywordFallback;
}
