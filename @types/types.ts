/* eslint-disable @typescript-eslint/no-explicit-any */


export type LoginFormData = {
  email: string;
  password: string;
};

export type Client = {
  _id?: string;
  full_name: string;
  contact_number: string;
  color_belt: string;
  active: boolean;
  created_at?: string;
  email: string;
  born_date: string;
  gender: string;
};

export type RegisterForm = {
  full_name: string;
  email: string;
  born_date: string;
  gender: string;
  color_belt: string;
  contact_number: string;
  active: string; // String no formulário
};

// Tipo para o payload da API
export type ClientPayload = Omit<Client, '_id' | 'created_at'>;

export type RegisterModalProps = {
  openModal: boolean;
  onOpenChange?: (open: boolean) => void;
  mode: "create" | "edit";
  clientData?: Client; 
  fnMode: (data: ClientPayload) => Promise<unknown>; 
};