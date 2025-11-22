"use client";
import { Button } from "@workspace/ui/components/button"
import { useTRPC } from "@/lib/trpc"
import { useQuery } from "@tanstack/react-query";

export default function Page() {
const trpc = useTRPC();
const { data } = useQuery(trpc.hello.queryOptions());
  return (
    <div className="flex items-center justify-center min-h-svh">
      <div className="flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Hello World</h1>
        <Button size="sm">Button</Button>
        <p>{data?.message}</p>
      </div>
    </div>
  )
}
