import type { RiskLevel } from "@/types/review";
import { Badge } from "@/components/ui/badge";

const RISK_CONFIG: Record<
  RiskLevel,
  { label: string; className: string }
> = {
  high: {
    label: "高风险",
    className:
      "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  },
  medium: {
    label: "中风险",
    className:
      "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  },
  low: {
    label: "低风险",
    className:
      "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  },
};

export function RiskBadge({ level }: { level: RiskLevel }) {
  const config = RISK_CONFIG[level] ?? RISK_CONFIG.high;
  return (
    <Badge variant="outline" className={config.className}>
      {config.label}
    </Badge>
  );
}
