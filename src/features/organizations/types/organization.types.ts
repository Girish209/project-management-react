import type { User } from "../../../shared/types/common";

export interface Organization {
  id: string;
  name: string;
  slug: string;
  logo_path: string;
  timezone: string;
  settings: string;
  owner: User;
  created_at?: string;
  updated_at?: string;
}

export interface OrganizationRegisterPayload {
  name: string;
  slug: string;
  logo_path: string;
  timezone: string;
}

export interface OrganizationRegisterResponse {
  success: boolean;
  message: string;
  data: Organization;
}

export type ProjectStatus = "planning" | "active" | "on_hold" | "completed";

export type TaskStatus =
  | "todo"
  | "in_progress"
  | "review"
  | "done"
  | "completed";

export type TaskPriority = "low" | "medium" | "high";

export interface OrganizationDashboardOrganization {
  id: string;
  name: string;
  timezone: string | null;
}

export interface OrganizationDashboardOverview {
  projects: number;
  active_projects: number;
  members: number;
  open_tasks: number;
  overdue_tasks: number;
}

export interface UpcomingDeadline {
  id: string;
  project_id: string;
  project: string;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
  due_date: string;
}

export interface RecentProject {
  id: string;
  name: string;
  key: string | null;
  status: ProjectStatus;
  start_date: string | null;
  end_date: string | null;
  updated_at: string;
  progress: number;
}

export interface OrganizationDashboardData {
  organization: OrganizationDashboardOrganization;
  overview: OrganizationDashboardOverview;
  project_status: Partial<Record<ProjectStatus, number>>;
  task_status: Record<string, number>;
  upcoming_deadlines: UpcomingDeadline[];
  recent_projects: RecentProject[];
}
