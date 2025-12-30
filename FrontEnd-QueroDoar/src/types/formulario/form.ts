export interface DonationItem {
  itemName: string;
  condition: string;
  size?: string;
  quantity: number;
  notes?: string;
  photo: File | null; // foto individual do item
}

export interface FormValues {
  name: string;
  email: string;
  phone: string;

  category: 'roupas' | 'calcados' | 'brinquedos' | '';

  items: DonationItem[];

  itemName: string;
  condition: string;
  size?: string;
  quantity: number;
  notes?: string;

  photo: FileList | null;
}
