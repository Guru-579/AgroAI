import React from "react";
import { cn } from "@/lib/utils";

export default function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className={cn("rounded-lg border p-4 shadow-sm bg-card/50")}>
      <div className="mb-1 flex items-center gap-2 text-sm font-medium text-muted-foreground">
        {icon}
        {title}
      </div>
      <div className="text-2xl font-bold tracking-tight">{value}</div>
    </div>
  );
}
