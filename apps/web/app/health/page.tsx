"use client";

import { trpc } from "@/trpc/trpc";

export default function Health() {
  const health = trpc.healthCheck.useQuery();
  return (
    <div>
      <h1>Health</h1>
      <p>{health.data?.message}</p>
    </div>
  );
}
