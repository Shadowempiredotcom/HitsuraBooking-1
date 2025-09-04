interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: string;
  iconColor?: string;
  testId?: string;
}

export default function StatsCard({ title, value, change, icon, iconColor = "text-primary", testId }: StatsCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-6" data-testid={testId}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground" data-testid={`${testId}-title`}>{title}</p>
          <p className="text-2xl font-bold text-foreground" data-testid={`${testId}-value`}>{value}</p>
          {change && (
            <p className="text-sm text-green-600 mt-1" data-testid={`${testId}-change`}>{change}</p>
          )}
        </div>
        <div className={`w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center`}>
          <i className={`fas ${icon} ${iconColor}`}></i>
        </div>
      </div>
    </div>
  );
}
