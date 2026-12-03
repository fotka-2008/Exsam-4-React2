"use client";

import { useQuery } from "@tanstack/react-query";
import { getStats } from "@/lib/api";


export default function StatsBar() {
  const { data, isLoading } = useQuery({
    queryKey: ["stats"],
    queryFn: getStats,
  });

  if (isLoading || !data) {
    return <p>Loading...</p>;
    
   
  }

  return (
    <div className="flex gap-4 mb-4">
      <span>Total: {data.total}</span>
      <span>Completed: {data.completed}</span>
      <span>Active: {data.active}</span>
      <span>Overdue: {data.overdue}</span>
    </div>
  );
}