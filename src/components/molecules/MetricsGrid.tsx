import { DollarSign, TrendingUp, Award } from "lucide-react";
import { MetricCard } from "@/components/atoms/MetricCard";
import { calculateMetrics } from "@/data/salesData";

export const MetricsGrid = () => {
  const metrics = calculateMetrics();

  return (
    <div className="grid gap-4 md:grid-cols-3 mb-8">
      <MetricCard
        title="Total Sales (2024)"
        value={`$${(metrics.totalSales / 1000).toFixed(0)}K`}
        subtitle="Year to date"
        icon={DollarSign}
        trend="up"
      />
      <MetricCard
        title="Growth Rate"
        value={`${metrics.growthRate}%`}
        subtitle="vs. previous year"
        icon={TrendingUp}
        trend="up"
      />
      <MetricCard
        title="Top Category"
        value={metrics.topCategory}
        subtitle={`${metrics.topCategoryPercentage}% of total sales`}
        icon={Award}
        trend="neutral"
      />
    </div>
  );
};
