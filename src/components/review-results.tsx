import type { ReviewResult } from "@/types/review";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { RiskBadge } from "@/components/risk-badge";

const SCORE_COLOR: Record<string, string> = {
  high: "text-red-600",
  medium: "text-amber-600",
  low: "text-green-600",
};

const BORDER_COLOR: Record<string, string> = {
  high: "border-l-red-500",
  medium: "border-l-amber-500",
  low: "border-l-green-500",
};

export function ReviewResults({ result }: { result: ReviewResult }) {
  return (
    <div className="space-y-6">
      {/* Overall Score Card */}
      <Card>
        <CardContent className="flex items-center gap-6 p-6">
          <div className="flex flex-col items-center">
            <span
              className={`text-4xl font-bold ${SCORE_COLOR[result.overallRiskLevel] ?? ""}`}
            >
              {result.overallScore}
            </span>
            <span className="text-xs text-muted-foreground">/ 100</span>
          </div>
          <Separator orientation="vertical" className="h-16" />
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold">合同审查结果</h2>
              <RiskBadge level={result.overallRiskLevel} />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {result.summary}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Risk Clauses */}
      {result.riskClauses.length > 0 && (
        <Section
          title="风险条款"
          count={result.riskClauses.length}
          icon={
            <svg className="size-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
            </svg>
          }
        >
          {result.riskClauses.map((clause, i) => (
            <div
              key={i}
              className={`rounded-lg border border-l-4 p-4 ${BORDER_COLOR[clause.riskLevel] ?? ""}`}
            >
              <div className="mb-2 flex items-center gap-2">
                <RiskBadge level={clause.riskLevel} />
              </div>
              <blockquote className="mb-2 border-l-2 border-muted pl-3 text-sm italic text-muted-foreground">
                {clause.clause}
              </blockquote>
              <p className="mb-1 text-sm">
                <span className="font-medium">问题：</span>
                {clause.issue}
              </p>
              <p className="text-sm text-green-700 dark:text-green-400">
                <span className="font-medium">建议：</span>
                {clause.suggestion}
              </p>
            </div>
          ))}
        </Section>
      )}

      {/* Missing Clauses */}
      {result.missingClauses.length > 0 && (
        <Section
          title="缺失条款"
          count={result.missingClauses.length}
          icon={
            <svg className="size-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
            </svg>
          }
        >
          {result.missingClauses.map((clause, i) => (
            <div
              key={i}
              className={`rounded-lg border border-l-4 p-4 ${BORDER_COLOR[clause.importance] ?? ""}`}
            >
              <div className="mb-1 flex items-center gap-2">
                <span className="font-medium">{clause.clause}</span>
                <RiskBadge level={clause.importance} />
              </div>
              <p className="text-sm text-muted-foreground">
                {clause.explanation}
              </p>
            </div>
          ))}
        </Section>
      )}

      {/* Compliance Issues */}
      {result.complianceIssues.length > 0 && (
        <Section
          title="合规问题"
          count={result.complianceIssues.length}
          icon={
            <svg className="size-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z" />
            </svg>
          }
        >
          {result.complianceIssues.map((issue, i) => (
            <div
              key={i}
              className={`rounded-lg border border-l-4 p-4 ${BORDER_COLOR[issue.severity] ?? ""}`}
            >
              <div className="mb-1 flex items-center gap-2">
                <span className="font-medium text-sm">{issue.law}</span>
                <RiskBadge level={issue.severity} />
              </div>
              <p className="text-sm text-muted-foreground">{issue.issue}</p>
            </div>
          ))}
        </Section>
      )}

      {/* Positive Aspects */}
      {result.positiveAspects.length > 0 && (
        <Section
          title="合同优点"
          count={result.positiveAspects.length}
          icon={
            <svg className="size-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          }
        >
          <ul className="space-y-2">
            {result.positiveAspects.map((item, i) => (
              <li key={i} className="flex gap-2 text-sm">
                <span className="text-green-500 mt-0.5">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Recommendations */}
      {result.recommendations.length > 0 && (
        <Section
          title="改进建议"
          count={result.recommendations.length}
          icon={
            <svg className="size-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
            </svg>
          }
        >
          <ol className="space-y-2 list-decimal list-inside">
            {result.recommendations.map((item, i) => (
              <li key={i} className="text-sm">
                {item}
              </li>
            ))}
          </ol>
        </Section>
      )}
    </div>
  );
}

function Section({
  title,
  count,
  icon,
  children,
}: {
  title: string;
  count: number;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {icon}
          {title}
          <span className="ml-1 inline-flex size-5 items-center justify-center rounded-full bg-muted text-xs font-medium">
            {count}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">{children}</CardContent>
    </Card>
  );
}
