import type {
  InjectionResult,
  LegalTemplate,
  QualityChecks,
  QualityScoreResult,
} from "./types";

const LEVEL1_CHECKS = {
  format: 1,
  statute: 0.5,
  structure: 0.5,
  firm_knowledge: 0,
  precedents: 0.5,
  client_specific: 0,
};

const LEVEL3_BONUS_CHECKS = {
  firm_knowledge: 2,
  client_specific: 1,
  anti_pattern_aware: 0.5,
};

export function scoreOutput(
  output: string,
  level: 1 | 2 | 3,
  template: LegalTemplate,
  injection?: InjectionResult | null,
): QualityScoreResult {
  const checks = template.quality_checks ?? {};
  const text = output.toLowerCase();
  const breakdown: Record<string, number> = {};
  const details: string[] = [];
  let score = 0;
  const maxScore = 5;

  if (checks.required_header) {
    const has = text.includes(checks.required_header.toLowerCase());
    breakdown.header = has ? 1 : 0;
    score += breakdown.header;
    details.push(has ? "✓ Correct court header" : "✗ Missing court header");
  } else {
    breakdown.header = 0.5;
    score += text.length > 200 ? 0.5 : 0;
  }

  if (checks.required_sections) {
    let sectionScore = 0;
    for (const section of checks.required_sections) {
      if (text.includes(section.toLowerCase())) sectionScore += 0.5;
    }
    breakdown.structure = Math.min(1, sectionScore);
    score += breakdown.structure;
    details.push(
      breakdown.structure >= 0.5
        ? "✓ Required sections present"
        : "✗ Missing required sections",
    );
  } else {
    breakdown.structure = text.includes("prayer") || text.includes("grounds") ? 0.8 : 0.3;
    score += breakdown.structure * 0.5;
  }

  if (checks.required_statutes) {
    let statuteScore = 0;
    for (const statute of checks.required_statutes) {
      if (text.includes(statute.toLowerCase())) statuteScore += 0.4;
    }
    breakdown.statutes = Math.min(1, statuteScore);
    score += breakdown.statutes;
    details.push(
      breakdown.statutes >= 0.5
        ? "✓ Uses correct statutes (BNS/BNSS)"
        : "✗ Wrong or missing statutes",
    );
  }

  if (checks.forbidden_terms) {
    let penalty = 0;
    for (const term of checks.forbidden_terms) {
      if (text.includes(term.toLowerCase())) {
        penalty += 0.5;
        details.push(`✗ Uses deprecated term: ${term}`);
      }
    }
    breakdown.forbidden = -penalty;
    score -= penalty;
  }

  if (checks.closing_phrase) {
    const has = text.includes(checks.closing_phrase.toLowerCase());
    breakdown.closing = has ? 0.5 : 0;
    score += breakdown.closing;
    if (has) details.push("✓ Correct closing phrase");
  }

  if (level >= 2) {
    breakdown.template = 0.5;
    score += 0.5;
    details.push("✓ Template formatting applied");
  }

  if (level === 3 && injection) {
    let knowledgeScore = 0;
    for (const node of injection.injected_nodes) {
      const nodeText = `${node.node.title} ${node.node.content}`.toLowerCase();
      const keywords = nodeText
        .split(/\s+/)
        .filter((w) => w.length > 5)
        .slice(0, 5);
      const matched = keywords.some((kw) => text.includes(kw));
      if (matched) {
        knowledgeScore += 0.3;
        details.push(`✓ Firm knowledge reflected: ${node.node.node_id}`);
      }
    }
    breakdown.firm_knowledge = Math.min(
      LEVEL3_BONUS_CHECKS.firm_knowledge,
      knowledgeScore,
    );
    score += breakdown.firm_knowledge;

    const clientNodes = injection.injected_nodes.filter(
      (n) => n.node.node_type === "CLIENT_FACT",
    );
    if (clientNodes.length) {
      const clientMatched = clientNodes.some((n) => {
        const fact = n.node.content.toLowerCase();
        return (
          (fact.includes("police") && text.includes("police")) ||
          (fact.includes("first-time") && text.includes("first")) ||
          (fact.includes("minority") && text.includes("minority")) ||
          (fact.includes("startup") && text.includes("startup"))
        );
      });
      breakdown.client_specific = clientMatched
        ? LEVEL3_BONUS_CHECKS.client_specific
        : 0;
      score += breakdown.client_specific;
      if (clientMatched) details.push("✓ Client-specific facts incorporated");
    }

    const antiPatterns = injection.injected_nodes.filter(
      (n) => n.node.node_type === "ANTI_PATTERN",
    );
    if (antiPatterns.some((n) => n.node.node_id === "AP-001")) {
      const siddharthBlind =
        text.includes("siddharth") && !text.includes("distinguish");
      breakdown.anti_pattern = siddharthBlind ? 0 : LEVEL3_BONUS_CHECKS.anti_pattern_aware;
      score += breakdown.anti_pattern;
    }
  }

  if (text.includes("scc") || text.includes("docid") || text.includes("court held")) {
    breakdown.precedents = 0.5;
    score += 0.5;
    details.push("✓ Case precedents cited");
  }

  if (level === 1) {
    score = Math.min(maxScore, score * LEVEL1_CHECKS.format + 1.5);
    if (text.includes("ipc") || text.includes("dear sir") || text.includes("section 420")) {
      score = Math.max(1.5, score - 1);
      details.push("✗ Generic/wrong format detected");
    }
  }

  const normalized = Math.max(0, Math.min(maxScore, Number(score.toFixed(1))));

  return {
    score: normalized,
    max_score: maxScore,
    breakdown,
    details,
  };
}
