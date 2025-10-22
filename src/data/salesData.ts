// Mock sales data for 2022-2024
export interface MonthlySales {
  month: string;
  sales2022: number;
  sales2023: number;
  sales2024: number;
}

export interface YearlySales {
  year: string;
  sales: number;
  growth: number;
}

export interface CategorySales {
  name: string;
  value: number;
  percentage: number;
}

export const monthlySalesData: MonthlySales[] = [
  { month: "Jan", sales2022: 45000, sales2023: 52000, sales2024: 64000 },
  { month: "Feb", sales2022: 52000, sales2023: 61000, sales2024: 71000 },
  { month: "Mar", sales2022: 48000, sales2023: 58000, sales2024: 68000 },
  { month: "Apr", sales2022: 61000, sales2023: 72000, sales2024: 85000 },
  { month: "May", sales2022: 55000, sales2023: 66000, sales2024: 78000 },
  { month: "Jun", sales2022: 67000, sales2023: 79000, sales2024: 92000 },
  { month: "Jul", sales2022: 52000, sales2023: 63000, sales2024: 74000 },
  { month: "Aug", sales2022: 58000, sales2023: 69000, sales2024: 81000 },
  { month: "Sep", sales2022: 63000, sales2023: 75000, sales2024: 88000 },
  { month: "Oct", sales2022: 72000, sales2023: 85000, sales2024: 99000 },
  { month: "Nov", sales2022: 68000, sales2023: 81000, sales2024: 95000 },
  { month: "Dec", sales2022: 79000, sales2023: 94000, sales2024: 110000 },
];

export const yearlySalesData: YearlySales[] = [
  { year: "2022", sales: 720000, growth: 0 },
  { year: "2023", sales: 855000, growth: 18.75 },
  { year: "2024", sales: 1005000, growth: 17.54 },
];

export const categorySalesData: CategorySales[] = [
  { name: "Electronics", value: 350000, percentage: 34.8 },
  { name: "Clothing", value: 280000, percentage: 27.9 },
  { name: "Home & Garden", value: 195000, percentage: 19.4 },
  { name: "Sports", value: 120000, percentage: 11.9 },
  { name: "Books", value: 60000, percentage: 6.0 },
];

// Calculate total sales and metrics
export const calculateMetrics = () => {
  const currentYearSales = yearlySalesData[2].sales;
  const previousYearSales = yearlySalesData[1].sales;
  const growthRate = ((currentYearSales - previousYearSales) / previousYearSales) * 100;
  
  const topCategory = categorySalesData.reduce((prev, current) => 
    prev.value > current.value ? prev : current
  );

  return {
    totalSales: currentYearSales,
    growthRate: growthRate.toFixed(1),
    topCategory: topCategory.name,
    topCategoryPercentage: topCategory.percentage,
  };
};
