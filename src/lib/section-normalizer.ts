import type { NormalizationResult, SectionMapping } from "./types";
import { getSectionMappings } from "./repository";

export async function normalizeSections(text: string): Promise<NormalizationResult> {
  const mappings = await getSectionMappings();
  let result = text;
  const replacements: Array<{ from: string; to: string }> = [];

  const sorted = [...mappings].sort(
    (a, b) => b.old_section.length - a.old_section.length,
  );

  for (const mapping of sorted) {
    const patterns = [
      mapping.old_section,
      mapping.old_section.replace("Section ", "S."),
      mapping.old_section.replace("Section ", "Sec. "),
      mapping.old_section.replace("Section ", "sec "),
    ];

    for (const pattern of patterns) {
      const regex = new RegExp(escapeRegex(pattern), "gi");
      if (regex.test(result)) {
        result = result.replace(regex, mapping.new_section);
        replacements.push({ from: pattern, to: mapping.new_section });
      }
    }
  }

  return { text: result, replacements };
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function normalizeSectionsSync(
  text: string,
  mappings: SectionMapping[],
): NormalizationResult {
  let result = text;
  const replacements: Array<{ from: string; to: string }> = [];
  const sorted = [...mappings].sort(
    (a, b) => b.old_section.length - a.old_section.length,
  );

  for (const mapping of sorted) {
    const regex = new RegExp(escapeRegex(mapping.old_section), "gi");
    if (regex.test(result)) {
      result = result.replace(regex, mapping.new_section);
      replacements.push({
        from: mapping.old_section,
        to: mapping.new_section,
      });
    }
  }

  return { text: result, replacements };
}
