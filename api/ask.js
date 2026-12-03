import { answerFromSources, searchKnowledge } from "./knowledge.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).setHeader("Allow", "POST").end();
  const question = typeof req.body?.question === "string" ? req.body.question.trim() : "";
  if (question.length < 3 || question.length > 600) return res.status(400).json({ error: "Please enter a question between 3 and 600 characters." });
  try {
    const result = answerFromSources(question, await searchKnowledge(question));
    return res.status(200).json(result);
  } catch {
    return res.status(503).json({ error: "The reference chat is temporarily unavailable. Please try again." });
  }
}
