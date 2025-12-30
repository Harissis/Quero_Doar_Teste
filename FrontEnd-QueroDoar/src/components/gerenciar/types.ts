// src/lib/gerenciar/types.ts
export type DonationItem = {
  itemName: string;
  condition?: string; // usaremos para descrição/tamanho
  size?: string;
  quantity: number;
  notes?: string;
  photo?: string | null;
};

export type Donation = {
  id: number;
  name: string; // mapeado para nomeCompleto no backend
  email: string;
  phone: string; // telefone
  category: "roupas" | "brinquedos" | "calcados" | string;
  date: string; // YYYY-MM-DD (dataDoacao)
  status: "pendente" | "aprovada" | "recusada" | string;
  items: DonationItem[]; // frontend tem lista; backend salva o primeiro item
  protocolo?: string;
};
