'use client';

import { Button } from "@/components/ui/button";
import { ClipboardCopy } from "lucide-react";

type ResultRowProps = {
  label: string;
  value: string;
  onCopy: () => void;
};

export function ResultRow({ label, value, onCopy }: ResultRowProps) {
  return (
    <div className="flex items-center justify-between rounded-lg border bg-secondary/50 p-3 pr-2 transition-all group">
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="font-mono text-lg font-semibold tracking-wider text-foreground">
          {value}
        </p>
      </div>
      <Button variant="ghost" size="icon" onClick={onCopy} aria-label={`Copy ${label}`}>
        <ClipboardCopy className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-accent-foreground" />
      </Button>
    </div>
  );
}
