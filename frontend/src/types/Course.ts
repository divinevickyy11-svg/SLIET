export interface Course {
  id: string;
  name: string;
  type: "IELTS Academic" | "IELTS General";
  duration: string;
  fee: number;
  trainer: string;
  status: "Active" | "Inactive";
  description: string;
}