export type RiskLevel = "high" | "medium" | "low";

export interface RiskClause {
  clause: string;
  riskLevel: RiskLevel;
  issue: string;
  suggestion: string;
}

export interface MissingClause {
  clause: string;
  importance: RiskLevel;
  explanation: string;
}

export interface ComplianceIssue {
  law: string;
  issue: string;
  severity: RiskLevel;
}

export interface ReviewResult {
  overallRiskLevel: RiskLevel;
  overallScore: number;
  summary: string;
  riskClauses: RiskClause[];
  missingClauses: MissingClause[];
  complianceIssues: ComplianceIssue[];
  positiveAspects: string[];
  recommendations: string[];
}

export type ReviewState = "idle" | "uploading" | "streaming" | "done" | "error";
