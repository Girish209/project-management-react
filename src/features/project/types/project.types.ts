export type ProjectStatus =
  | "planning"
  | "active"
  | "on_hold"
  | "completed"
  | "archived";

export interface Project {
  id: number;
  name: string;
  key: string;
  description: string;
  status: ProjectStatus;

  startDate: string;
  endDate: string;

  progress: number;

  ownerId: number;

  memberCount: number;
  taskCount: number;
  completedTaskCount: number;

  createdAt: string;
  updatedAt: string;
}

export interface CreateProjectPayload {
  name: string;
  key: string;
  description: string;
  startDate: string;
  endDate: string;
}

export interface UpdateProjectPayload {
  name?: string;
  description?: string;
  status?: ProjectStatus;
  startDate?: string;
  endDate?: string;
}

export type MemberRole =
  | "Project Manager"
  | "Frontend Developer"
  | "Backend Developer"
  | "QA Engineer";

export interface ProjectMember {
  id: number;
  name: string;
  email: string;
  avatar: string;
  role: MemberRole;
  joinedAt: string;
}

export interface ProjectFilters {
  search?: string;
  status?: ProjectStatus;
}

