import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value?: string | React.ReactNode;
  description?: string;
  className?: string;
  children?: React.ReactNode;
}

export function StatCard({ title, value, description, className, children }: StatCardProps) {
  return (
    <Card className={cn(className)}>
      <CardHeader className="pb-2">
        <p className="text-muted-foreground text-sm font-medium">{title}</p>
      </CardHeader>
      <CardContent>
        {value !== undefined && <p className="text-2xl font-bold">{value}</p>}
        {description && <p className="text-muted-foreground text-sm">{description}</p>}
        {children}
      </CardContent>
    </Card>
  );
}
