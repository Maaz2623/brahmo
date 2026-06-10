import type {
  InjectedNode,
  InjectionResult,
  KnowledgeNode,
  NodeType,
} from "./types";
import { getKnowledgeNodes } from "./repository";

const TOKEN_BUDGET = 3000;
const NODE_PRIORITY: Record<NodeType, number> = {
  CONSTRAINT: 1,
  ANTI_PATTERN: 2,
  DECISION: 3,
  CLIENT_FACT: 4,
};

function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

function extractQueryTerms(query: string): string[] {
  const stopWords = new Set([
    "the", "a", "an", "for", "and", "or", "under", "section", "draft",
    "client", "with", "who", "has", "been", "is", "are", "was", "of", "in",
    "to", "at", "by", "on", "from", "this", "that", "my", "our",
  ]);
  return query
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stopWords.has(w));
}

function scoreNodeRelevance(
  node: KnowledgeNode,
  query: string,
  queryTerms: string[],
  matterId?: string,
  clientId?: string,
): { score: number; reason: string } {
  let score = 0;
  const reasons: string[] = [];
  const q = query.toLowerCase();
  const content = `${node.title} ${node.content}`.toLowerCase();

  for (const tag of node.tags) {
    if (q.includes(tag.replace(/_/g, " ")) || q.includes(tag)) {
      score += 15;
      reasons.push(`tag:${tag}`);
    }
    for (const term of queryTerms) {
      if (tag.includes(term) || term.includes(tag)) {
        score += 8;
        reasons.push(`tag-term:${tag}/${term}`);
      }
    }
  }

  for (const term of queryTerms) {
    if (content.includes(term)) {
      score += 5;
      reasons.push(`content:${term}`);
    }
  }

  if (node.node_type === "CLIENT_FACT") {
    if (matterId && node.matter_id === matterId) {
      score += 50;
      reasons.push("matter match");
    }
    if (clientId && node.client_id === clientId) {
      score += 40;
      reasons.push("client match");
    }
  }

  if (q.includes("bail") && node.tags.includes("bail")) {
    score += 12;
    reasons.push("bail context");
  }
  if (q.includes("quash") && node.tags.includes("quashing")) {
    score += 12;
    reasons.push("quashing context");
  }
  if (q.includes("nda") && node.tags.includes("nda")) {
    score += 12;
    reasons.push("nda context");
  }
  if (q.includes("nclt") && node.tags.includes("nclt")) {
    score += 12;
    reasons.push("nclt context");
  }
  if (q.includes("318") && node.tags.includes("section_318")) {
    score += 15;
    reasons.push("section 318 match");
  }
  if (q.includes("cooperat") && node.tags.includes("cooperation")) {
    score += 20;
    reasons.push("cooperation match");
  }

  if (score === 0 && node.node_type === "CONSTRAINT") {
    score = 3;
    reasons.push("baseline constraint");
  }

  return {
    score,
    reason: reasons.length ? reasons.join(", ") : "general relevance",
  };
}

function formatNodes(nodes: InjectedNode[], label: string): string {
  if (!nodes.length) return `No ${label} nodes injected.`;
  return nodes
    .map(
      (n) =>
        `[${n.node.node_id}] ${n.node.title}: ${n.node.content} (relevance: ${n.relevance_score.toFixed(1)})`,
    )
    .join("\n\n");
}

export async function injectKnowledge(
  query: string,
  practiceAreas: string | string[],
  options?: {
    matterId?: string;
    clientId?: string;
    tokenBudget?: number;
  },
): Promise<InjectionResult> {
  const areas = Array.isArray(practiceAreas)
    ? practiceAreas
    : [practiceAreas];
  const budget = options?.tokenBudget ?? TOKEN_BUDGET;
  const queryTerms = extractQueryTerms(query);

  const allNodes = await getKnowledgeNodes(areas.filter((a) => a !== "general"));

  const scored = allNodes
    .map((node) => {
      const { score, reason } = scoreNodeRelevance(
        node,
        query,
        queryTerms,
        options?.matterId,
        options?.clientId,
      );
      const token_count = estimateTokens(`${node.title}: ${node.content}`);
      return {
        node,
        relevance_score: score,
        token_count,
        injection_reason: reason,
      } satisfies InjectedNode;
    })
    .filter((n) => n.relevance_score > 0)
    .sort((a, b) => {
      const priorityA = NODE_PRIORITY[a.node.node_type as NodeType];
      const priorityB = NODE_PRIORITY[b.node.node_type as NodeType];
      const priorityDiff = priorityA - priorityB;
      if (priorityDiff !== 0) return priorityDiff;
      return b.relevance_score - a.relevance_score;
    });

  const injected: InjectedNode[] = [];
  const truncated: string[] = [];
  let tokenUsed = 0;

  for (const item of scored) {
    if (tokenUsed + item.token_count <= budget) {
      injected.push(item);
      tokenUsed += item.token_count;
    } else {
      truncated.push(
        `${item.node.node_id} (${item.node.node_type}, ${item.token_count} tokens)`,
      );
    }
  }

  const byType = (type: NodeType) =>
    injected.filter((n) => n.node.node_type === type);

  return {
    constraints: formatNodes(byType("CONSTRAINT"), "constraint"),
    anti_patterns: formatNodes(byType("ANTI_PATTERN"), "anti-pattern"),
    decisions: formatNodes(byType("DECISION"), "decision"),
    client_facts: formatNodes(byType("CLIENT_FACT"), "client fact"),
    injected_nodes: injected,
    token_used: tokenUsed,
    token_budget: budget,
    truncated,
  };
}

export function applyInjectionToTemplate(
  template: string,
  injection: InjectionResult,
  precedents: string,
): string {
  return template
    .replace("{INJECTION_CONSTRAINTS}", injection.constraints)
    .replace("{INJECTION_ANTI_PATTERNS}", injection.anti_patterns)
    .replace("{INJECTION_DECISIONS}", injection.decisions)
    .replace("{INJECTION_CLIENT}", injection.client_facts)
    .replace("{INJECTION_PRECEDENTS}", precedents);
}

export function applyInjectionToTemplatePartial(
  template: string,
  precedents: string,
): string {
  return template
    .replace("{INJECTION_CONSTRAINTS}", "No firm constraints applied (Level 2).")
    .replace("{INJECTION_ANTI_PATTERNS}", "No anti-patterns applied (Level 2).")
    .replace("{INJECTION_DECISIONS}", "No past decisions applied (Level 2).")
    .replace("{INJECTION_CLIENT}", "No client-specific facts applied (Level 2).")
    .replace("{INJECTION_PRECEDENTS}", precedents);
}
