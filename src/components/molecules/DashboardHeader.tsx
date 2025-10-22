import { BarChart3 } from "lucide-react";

export const DashboardHeader = () => {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 bg-gradient-primary rounded-lg">
          <BarChart3 className="h-6 w-6 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-foreground">Sales Dashboard</h1>
      </div>
      <p className="text-muted-foreground">
        Overview of sales performance from 2022 to 2024
      </p>
    </div>
  );
};
