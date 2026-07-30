export interface BatchAssignment {
  id: string;
  studentId: string;
  batchId: string;
  assignedDate: string;
  status: "Active" | "Completed";
}