import { SUPABASE_ANON_KEY, SUPABASE_URL } from "../src/supabase-config.js";

export async function searchKnowledge(question) {
  const response = await fetch(`${SUPABASE_URL}/functions/v1/numerology-search`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      apikey: SUPABASE_ANON_KEY,
      authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    },
    body: JSON.stringify({ question: question.slice(0, 600) }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Knowledge search is unavailable.");
  return Array.isArray(data.sources) ? data.sources : [];
}

function cleanOcr(text) {
  return text.replace(/\s+/g, " ").replace(/[|~^]{2,}/g, " ").trim();
}

export function answerFromSources(question, sources) {
  if (!sources.length || (sources[0].similarity ?? 0) < 0.18) {
    return { answer: "I could not find a close passage in the scanned reference. Try a more specific question, such as a number, a calculation, or a numerology tradition.", sources: [] };
  }
  const selected = sources.slice(0, 2);
  const excerpts = selected.map(source => cleanOcr(source.content).slice(0, 620)).filter(Boolean);
  const answer = excerpts.length
    ? `I found these passages related to “${question.trim().slice(0, 110)}” in the reference:\n\n${excerpts.map((text, i) => `${i + 1}. ${text}${text.length === 620 ? "…" : ""}`).join("\n\n")}\n\nThe scan was OCR-processed, so a few words may be imperfect. Numerology traditions can interpret the same topic differently.`
    : "I found a match, but the scanned text was not readable enough to show. Try another wording.";
  return { answer, sources: selected.map(({ source_title, page_start, page_end, similarity }) => ({ source_title, page_start, page_end, similarity })) };
}
