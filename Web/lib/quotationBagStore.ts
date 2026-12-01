"use client";

export type QuoteVertical = "Solar" | "RO & Water" | "Electrical";

export interface QuotationBagItem {
  id: string;
  vertical: QuoteVertical;
  title: string;
  subtitle: string;
  spec: string;
  unitPrice: number;
  subsidy: number;
  quantity: number;
}

const BAG_STORAGE_KEY = "prigo_combined_quote_bag_v1";
export const BAG_UPDATED_EVENT = "prigo-quote-bag-updated";
export const OPEN_DRAWER_EVENT = "prigo-open-quote-drawer";

export function getQuotationBag(): QuotationBagItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as QuotationBagItem[]) : [];
  } catch {
    return [];
  }
}

function saveQuotationBag(items: QuotationBagItem[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent(BAG_UPDATED_EVENT, { detail: items }));
  } catch (err) {
    console.error("Failed to save quotation bag:", err);
  }
}

export function addToQuotationBag(
  item: Omit<QuotationBagItem, "quantity">
): QuotationBagItem[] {
  const existing = getQuotationBag();
  const idx = existing.findIndex((i) => i.id === item.id);
  let next: QuotationBagItem[];
  if (idx >= 0) {
    next = existing.map((i, k) =>
      k === idx ? { ...i, quantity: i.quantity + 1 } : i
    );
  } else {
    next = [...existing, { ...item, quantity: 1 }];
  }
  saveQuotationBag(next);
  return next;
}

export function updateBagItemQty(id: string, delta: number): QuotationBagItem[] {
  const existing = getQuotationBag();
  const next = existing
    .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
    .filter((i) => i.quantity > 0);
  saveQuotationBag(next);
  return next;
}

export function removeFromQuotationBag(id: string): QuotationBagItem[] {
  const next = getQuotationBag().filter((i) => i.id !== id);
  saveQuotationBag(next);
  return next;
}

export function clearQuotationBag(): void {
  saveQuotationBag([]);
}

export function openCombinedQuotationDrawer(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_DRAWER_EVENT));
}
