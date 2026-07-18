export interface Notification {
  id: number;
  title: string;
  message: string;
  type: "task" | "project" | "employee" | "team" | "role" | "organization";
  read: boolean;
  createdAt: string;
}
