import { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
}

export const MetricCard = ({ title, value, subtitle, icon: Icon, trend = "neutral" }: MetricCardProps) => {
  const trendColors = {
    up: "text-chart-3",
    down: "text-destructive",
    neutral: "text-muted-foreground",
  };

  return (
    <Card className="bg-gradient-card shadow-md hover:shadow-lg transition-all duration-300">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-4 w-4 text-primary" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        {subtitle && (
          <p className={`text-xs ${trendColors[trend]} mt-1`}>
            {subtitle}
          </p>
        )}
      </CardContent>
    </Card>
  );
};
