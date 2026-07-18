export type TaskPriority = "low" | "medium" | "high" | "critical";

export type TaskStatus =
  | "todo"
  | "in_progress"
  | "review"
  | "completed"
  | "blocked";

export interface Task {
  id: number;
  title: string;
  description: string;
  projectId: number;
  project: string;
  assigneeId: number;
  assignee: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  estimatedHours: number;
  labels: string[];
  createdAt: string;
  updatedAt: string;
}
