export type Client = {
  _id: string;
  full_name: string;
  contact_number: string;
  color_belt: string;
  active: boolean;
  created_at: string;
};

export type LoginFormData = {
  email: string;
  password: string;
};

export type RegisterForm = {
  full_name: string;
  email: string;
  born_date: string;
  gender: string;
  color_belt: string;
  contact_number: string;
  active: string;
};

export type RegisterModalProps = {
  openModal: boolean;
  onOpenChange?: (open: boolean) => void; 
};
