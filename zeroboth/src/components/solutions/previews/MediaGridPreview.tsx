import { Play } from "lucide-react";

const items = [
  { title: "Onboarding walkthrough", duration: "4:12" },
  { title: "Product demo", duration: "2:48" },
  { title: "Q3 all-hands recording", duration: "38:05" },
  { title: "Feature deep dive", duration: "6:21" },
];

export function MediaGridPreview() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((item) => (
        <div key={item.title} className="rounded-lg border border-border bg-bg-raised p-2">
          <div className="relative flex aspect-video items-center justify-center rounded-md bg-bg">
            <Play className="h-5 w-5 text-brand-soft" fill="currentColor" />
            <span className="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[9px] text-white">
              {item.duration}
            </span>
          </div>
          <p className="mt-2 text-[11px] text-ink-secondary">{item.title}</p>
        </div>
      ))}
    </div>
  );
}
