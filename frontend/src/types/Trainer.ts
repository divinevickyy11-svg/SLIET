export interface Trainer {
  id: string;
  name: string;
  mobile: string;
  email: string;
  subject: string;
  experience: string;
  status: "Active" | "Inactive";
}