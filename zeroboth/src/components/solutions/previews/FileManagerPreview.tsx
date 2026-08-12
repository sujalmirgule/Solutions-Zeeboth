import { Folder, FileText, Image, FileSpreadsheet } from "lucide-react";

const items = [
  { name: "Marketing Assets", type: "folder" },
  { name: "Contracts", type: "folder" },
  { name: "Q3 Report.pdf", type: "doc" },
  { name: "Product Screenshot.png", type: "image" },
  { name: "Budget.xlsx", type: "sheet" },
];

const icons = {
  folder: Folder,
  doc: FileText,
  image: Image,
  sheet: FileSpreadsheet,
};

export function FileManagerPreview() {
  return (
    <div className="rounded-lg border border-border bg-bg-raised">
      {items.map((item, i) => {
        const Icon = icons[item.type as keyof typeof icons];
        return (
          <div
            key={item.name}
            className={
              i !== items.length - 1
                ? "flex items-center gap-3 border-b border-border px-4 py-2.5"
                : "flex items-center gap-3 px-4 py-2.5"
            }
          >
            <Icon className="h-4 w-4 shrink-0 text-brand-soft" />
            <span className="text-xs text-ink-secondary">{item.name}</span>
          </div>
        );
      })}
    </div>
  );
}
