// Status da doação (adicionamos "recusado")
export type DonationStatus = "pendente" | "concluida" | "recusado";

// Item individual dentro de uma doação
export interface DonationItem {
  itemName: string;
  condition: "Novo" | "Pouco usado" | "Usado" | string;
  size?: string;
  quantity: number;
  notes?: string;
  photo?: string | null;
}

// Estrutura principal da Doação
export interface Donation {
  id: number;
  name: string;
  email: string;
  phone: string;

  category: "roupas" | "brinquedos" | "calcados" | "outros";

  status: DonationStatus;

  date: string; // ISO string — "2025-11-20"

  items: DonationItem[];

  // protocolo é opcional no type, mas será exigido no front apenas em edição
  protocolo?: string;
}