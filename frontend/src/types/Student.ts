export interface Student {
  id: string;
  name: string;
  mobile: string;
  email: string;
  course: string;
  batch: string;
  status: "Active" | "Inactive";
}