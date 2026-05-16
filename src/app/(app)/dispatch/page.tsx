import { DispatchBoard } from "@/components/dispatch/dispatch-board";

export default function DispatchPage() {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-semibold md:text-3xl">Dispatch board</h1>
        <p className="text-sm text-muted-foreground">Operations board for moving route stops from planning to delivery confirmation.</p>
      </div>
      <DispatchBoard />
    </div>
  );
}

