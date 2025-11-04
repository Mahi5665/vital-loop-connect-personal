import { Badge } from "@/components/ui/badge";

type RiskLevel = "low" | "moderate" | "high" | "critical";

interface RiskBadgeProps {
  level: RiskLevel;
  className?: string;
}

const riskConfig = {
  low: {
    label: "Low Risk",
    className: "bg-risk-low/10 text-risk-low border-risk-low/20 hover:bg-risk-low/20",
  },
  moderate: {
    label: "Moderate",
    className: "bg-risk-moderate/10 text-risk-moderate border-risk-moderate/20 hover:bg-risk-moderate/20",
  },
  high: {
    label: "High Risk",
    className: "bg-risk-high/10 text-risk-high border-risk-high/20 hover:bg-risk-high/20",
  },
  critical: {
    label: "Critical",
    className: "bg-risk-critical/10 text-risk-critical border-risk-critical/20 hover:bg-risk-critical/20",
  },
};

const RiskBadge = ({ level, className }: RiskBadgeProps) => {
  const config = riskConfig[level];
  
  return (
    <Badge variant="outline" className={`${config.className} ${className}`}>
      {config.label}
    </Badge>
  );
};

export default RiskBadge;
