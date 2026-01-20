import { Building2, Users, DollarSign, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  description?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

function StatCard({
  title,
  value,
  icon,
  description,
  trend,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "bg-white rounded-xl shadow-sm border border-gray-200 p-5 sm:p-6",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
            {value}
          </p>
          {description && (
            <p className="text-sm text-gray-500 mt-1">{description}</p>
          )}
          {trend && (
            <p
              className={cn(
                "text-sm font-medium mt-2",
                trend.isPositive ? "text-green-600" : "text-red-600"
              )}
            >
              {trend.isPositive ? "+" : "-"}
              {Math.abs(trend.value)}%{" "}
              <span className="text-gray-500 font-normal">vs last month</span>
            </p>
          )}
        </div>
        <div className="p-3 bg-primary-50 rounded-xl">{icon}</div>
      </div>
    </div>
  );
}

interface DashboardStatsProps {
  stats: {
    totalLeads: number;
    newLeadsThisMonth: number;
    activeProperties: number;
    soldThisMonth: number;
  };
}

export default function DashboardStats({ stats }: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      <StatCard
        title="Total Leads"
        value={stats.totalLeads}
        icon={<Users className="h-6 w-6 text-primary-600" />}
        description={`${stats.newLeadsThisMonth} this month`}
      />
      <StatCard
        title="Active Properties"
        value={stats.activeProperties}
        icon={<Building2 className="h-6 w-6 text-primary-600" />}
      />
      <StatCard
        title="Sold This Month"
        value={stats.soldThisMonth}
        icon={<CheckCircle className="h-6 w-6 text-primary-600" />}
      />
      <StatCard
        title="New Leads"
        value={stats.newLeadsThisMonth}
        icon={<DollarSign className="h-6 w-6 text-primary-600" />}
        description="This month"
      />
    </div>
  );
}
