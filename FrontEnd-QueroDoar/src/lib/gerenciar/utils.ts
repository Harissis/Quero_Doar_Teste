// src/lib/gerenciar/utils.ts

import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Donation } from "./types";

/**
 * Une classes usando clsx + tailwind-merge.
 * Essencial para todos os componentes Shadcn.
 */
export function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

/**
 * Filtra doações por nome, email, telefone ou nome do item.
 */
export function filterDonations(donations: Donation[], query: string): Donation[] {
  if (!query.trim()) return donations;

  const q = query.toLowerCase();

  return donations.filter((d) =>
    (
      d.nomeCompleto +
      d.email +
      d.telefone +
      d.itemNome
    )
      .toLowerCase()
      .includes(q)
  );
}

/**
 * Ordenação simples por campo e direção.
 */
export function sortDonations(
  donations: Donation[],
  field: keyof Donation,
  direction: "asc" | "desc"
): Donation[] {
  return [...donations].sort((a, b) => {
    const A = a[field] ?? "";
    const B = b[field] ?? "";

    if (A < B) return direction === "asc" ? -1 : 1;
    if (A > B) return direction === "asc" ? 1 : -1;
    return 0;
  });
}

/**
 * Paginação simples.
 */
export function paginate<T>(items: T[], page: number, perPage: number): T[] {
  const start = (page - 1) * perPage;
  return items.slice(start, start + perPage);
}
