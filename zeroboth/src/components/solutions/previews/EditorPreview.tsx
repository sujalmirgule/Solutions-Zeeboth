import { Bold, Italic, Underline, List, Link2, Image as ImageIcon } from "lucide-react";

export function EditorPreview() {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-bg-raised">
      <div className="flex items-center gap-1 border-b border-border px-3 py-2">
        {[Bold, Italic, Underline, List, Link2, ImageIcon].map((Icon, i) => (
          <span key={i} className="flex h-6 w-6 items-center justify-center rounded text-ink-muted">
            <Icon className="h-3.5 w-3.5" />
          </span>
        ))}
        <span className="ml-auto rounded-full border border-emerald-800 bg-emerald-950 px-2 py-0.5 text-[10px] text-emerald-400">
          Draft
        </span>
      </div>
      <div className="space-y-2 px-4 py-4">
        <div className="h-3 w-2/3 rounded bg-bg" />
        <div className="h-2 w-full rounded bg-bg" />
        <div className="h-2 w-full rounded bg-bg" />
        <div className="h-2 w-4/5 rounded bg-bg" />
        <div className="mt-3 h-16 w-full rounded bg-bg" />
      </div>
    </div>
  );
}
