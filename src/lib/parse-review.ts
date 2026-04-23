import type { ReviewResult } from "@/types/review";

const EMPTY_RESULT: ReviewResult = {
  overallRiskLevel: "high",
  overallScore: 0,
  summary: "",
  riskClauses: [],
  missingClauses: [],
  complianceIssues: [],
  positiveAspects: [],
  recommendations: [],
};

export function parseReviewResult(raw: string): ReviewResult {
  try {
    const parsed = JSON.parse(raw);

    return {
      overallRiskLevel: parsed.overallRiskLevel ?? "high",
      overallScore:
        typeof parsed.overallScore === "number" ? parsed.overallScore : 0,
      summary: parsed.summary ?? raw,
      riskClauses: Array.isArray(parsed.riskClauses)
        ? parsed.riskClauses
        : [],
      missingClauses: Array.isArray(parsed.missingClauses)
        ? parsed.missingClauses
        : [],
      complianceIssues: Array.isArray(parsed.complianceIssues)
        ? parsed.complianceIssues
        : [],
      positiveAspects: Array.isArray(parsed.positiveAspects)
        ? parsed.positiveAspects
        : [],
      recommendations: Array.isArray(parsed.recommendations)
        ? parsed.recommendations
        : [],
    };
  } catch {
    return {
      ...EMPTY_RESULT,
      summary: raw || "AI 返回结果解析失败",
    };
  }
}
