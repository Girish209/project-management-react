export type ProjectStatus =
  | "planning"
  | "active"
  | "on_hold"
  | "completed"
  | "archived";

export interface Project {
  id: string;
  name: string;
  key: string;
  description: string;
  status: ProjectStatus;
  start_date: string;
  end_date: string;
  // progress: number;
  owner_member_id?: string;
  memberCount?: number;
  taskCount?: number;
  completedTaskCount?: number;
  created_at?: string;
  updated_at?: string;
  archieved_at?: string;
}

export interface ProjectResponse {
  success: boolean;
  message: string;
  data: Project;
}

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

export interface PaginationMeta {
  current_page: number;
  from: number | null;
  last_page: number;
  links: PaginationLink[];
  path: string;
  per_page: number;
  to: number | null;
  total: number;
}

export interface ProjectListResponse {
  success: boolean;
  message: string;
  data: Project[];
  links: {
    first: string;
    last: string;
    prev: string | null;
    next: string | null;
  };
  meta: PaginationMeta;
}

export interface CreateProjectPayload {
  name: string;
  key: string;
  description: string;
  start_date: string;
  end_date: string;
  owner_member_id?: string | null;
}

export interface UpdateProjectPayload {
  name?: string;
  key?: string;
  description?: string;
  status?: ProjectStatus;
  start_date?: string;
  end_date?: string;
  owner_member_id?: string | null;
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

export interface DeleteProjectResponse {
  success: boolean;
  message: string;
}