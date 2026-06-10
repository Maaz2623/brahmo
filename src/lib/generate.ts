import { classifyQuery, classifyWithLLM } from "./template-selector";
import {
  applyInjectionToTemplate,
  applyInjectionToTemplatePartial,
  injectKnowledge,
} from "./knowledge-injector";
import {
  formatPrecedentsForPrompt,
  searchIndianKanoon,
} from "./indian-kanoon";
import { normalizeSections } from "./section-normalizer";
import { scoreOutput } from "./quality-scorer";
import { generateLegalText, classifyWithModel } from "./llm";
import { getMatterById, getTemplateById } from "./repository";
import type { GenerateResponse, LegalMatter, PracticeArea } from "./types";

export async function generateAllLevels(
  query: string,
  matterId?: string,
  useLLMClassification = false,
): Promise<GenerateResponse> {
  const matter = matterId ? await getMatterById(matterId) : undefined;

  let classification = await classifyQuery(query, matter);
  if (useLLMClassification && !matter) {
    classification = {
      ...(await classifyWithLLM(query, classifyWithModel)),
      template: classification.template,
    };
    const template = await getTemplateById(classification.template_id);
    if (template) classification.template = template;
  }

  const template =
    classification.template ??
    (await getTemplateById(classification.template_id));

  if (!template) {
    throw new Error(`Template not found: ${classification.template_id}`);
  }

  const practiceAreas: string[] = Array.isArray(classification.practice_area)
    ? classification.practice_area
    : [classification.practice_area];

  const injection = await injectKnowledge(query, practiceAreas, {
    matterId: matter?.matter_ref ?? matter?.matter_id,
    clientId: matter?.client_id,
  });

  const ikQuery = buildIKQuery(query, template.auto_research_query);
  const ikResearch = await searchIndianKanoon(ikQuery);
  const precedents = formatPrecedentsForPrompt(ikResearch);

  const level1Raw = await generateLegalText(
    "You are a general legal assistant. Draft a legal document or response. Use standard legal language. Do not use specific Indian court formats.",
    query,
  );
  const level1Norm = await normalizeSections(level1Raw);

  const level2Prompt = applyInjectionToTemplatePartial(
    template.system_prompt,
    precedents,
  );
  const level2Raw = await generateLegalText(level2Prompt, query);
  const level2Norm = await normalizeSections(level2Raw);

  const level3Prompt = applyInjectionToTemplate(
    template.system_prompt,
    injection,
    precedents,
  );
  const level3Raw = await generateLegalText(level3Prompt, query);
  const level3Norm = await normalizeSections(level3Raw);

  const level1Score = scoreOutput(level1Norm.text, 1, template);
  const level2Score = scoreOutput(level2Norm.text, 2, template);
  const level3Score = scoreOutput(level3Norm.text, 3, template, injection);

  return {
    classification,
    template,
    injection,
    ik_research: ikResearch,
    levels: [
      {
        level: 1,
        label: "Generic AI",
        output: level1Norm.text,
        quality: level1Score,
      },
      {
        level: 2,
        label: "Template Only",
        output: level2Norm.text,
        quality: level2Score,
      },
      {
        level: 3,
        label: "Template + Firm Knowledge",
        output: level3Norm.text,
        quality: level3Score,
      },
    ],
    normalization: [level1Norm, level2Norm, level3Norm],
    matter,
  };
}

function buildIKQuery(userQuery: string, templateQuery: string): string {
  const q = userQuery.toLowerCase();
  if (q.includes("defamation") || q.includes("356")) {
    return "criminal defamation Section 356 BNS Supreme Court";
  }
  if (q.includes("maintenance") || q.includes("125 crpc")) {
    return "maintenance Section 144 BNSS family court";
  }
  if (q.includes("employment")) {
    return "employment agreement India startup contract";
  }
  return `${templateQuery} ${extractSectionRef(userQuery)}`.trim();
}

function extractSectionRef(query: string): string {
  const match = query.match(/section\s+\d+[A-Za-z()]*\s*(BNS|BNSS|IPC|CrPC)?/gi);
  return match?.join(" ") ?? "";
}

export async function classifyOnly(
  query: string,
  matterId?: string,
): Promise<GenerateResponse["classification"] & { matter?: LegalMatter }> {
  const matter = matterId ? await getMatterById(matterId) : undefined;
  const result = await classifyQuery(query, matter);
  return { ...result, matter };
}

export async function injectOnly(
  query: string,
  practiceArea: PracticeArea | PracticeArea[],
  matterId?: string,
  clientId?: string,
) {
  return injectKnowledge(query, practiceArea, { matterId, clientId });
}
