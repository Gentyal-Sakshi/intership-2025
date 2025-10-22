import { DashboardHeader } from "@/components/molecules/DashboardHeader";
import { MetricsGrid } from "@/components/molecules/MetricsGrid";
import { SalesTrendChart } from "@/components/organisms/SalesTrendChart";
import { YearlyComparisonChart } from "@/components/organisms/YearlyComparisonChart";
import { CategoryBreakdownChart } from "@/components/organisms/CategoryBreakdownChart";

const Index = () => {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <DashboardHeader />
        <MetricsGrid />
        
        <div className="grid gap-6 mb-6">
          <SalesTrendChart />
        </div>
        
        <div className="grid gap-6 md:grid-cols-2">
          <YearlyComparisonChart />
          <CategoryBreakdownChart />
        </div>
      </div>
    </div>
  );
};

export default Index;
