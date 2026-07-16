export type TaskPriority = "low" | "medium" | "high" | "critical";

export type TaskStatus = "todo" | "in_progress" | "review" | "done";

export interface ProjectTask {
  id: number;
  title: string;
  description: string;

  priority: TaskPriority;
  status: TaskStatus;

  assigneeId: number;

  dueDate: string;

  workload: number; // hours
}
