import { type ProjectTask } from "../types/task.types";

export const projectTasks: ProjectTask[] = [
  {
    id: 1,
    title: "Create Login UI",
    description: "Build login page using Mantine",

    priority: "high",
    status: "done",

    assigneeId: 2,

    dueDate: "2026-06-10",

    workload: 6,
  },

  {
    id: 2,
    title: "Implement Register Page",
    description: "Create registration screen and validations",

    priority: "high",
    status: "done",

    assigneeId: 2,

    dueDate: "2026-06-12",

    workload: 8,
  },

  {
    id: 3,
    title: "Project Dashboard UI",
    description: "Create dashboard cards and charts",

    priority: "critical",
    status: "in_progress",

    assigneeId: 3,

    dueDate: "2026-06-25",

    workload: 16,
  },

  {
    id: 4,
    title: "Task Management Module",
    description: "Create task CRUD UI",

    priority: "critical",
    status: "review",

    assigneeId: 3,

    dueDate: "2026-06-28",

    workload: 20,
  },

  {
    id: 5,
    title: "Team Members Module",
    description: "Create team member management",

    priority: "medium",
    status: "todo",

    assigneeId: 5,

    dueDate: "2026-07-01",

    workload: 12,
  },
];
