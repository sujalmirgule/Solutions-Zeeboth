import { ShoppingCart } from "lucide-react";

const products = [
  { name: "Wireless Headphones", price: "$89.00" },
  { name: "Desk Lamp", price: "$34.00" },
  { name: "Canvas Backpack", price: "$56.00" },
  { name: "Ceramic Mug Set", price: "$22.00" },
];

export function StorePreview() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {products.map((p) => (
        <div key={p.name} className="rounded-lg border border-border bg-bg-raised p-3">
          <div className="aspect-square rounded-md bg-bg" />
          <p className="mt-2 text-[11px] text-ink-secondary">{p.name}</p>
          <div className="mt-1.5 flex items-center justify-between">
            <span className="text-xs font-medium text-ink-primary">{p.price}</span>
            <ShoppingCart className="h-3.5 w-3.5 text-brand-soft" />
          </div>
        </div>
      ))}
    </div>
  );
}
