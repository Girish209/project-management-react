import type { ProjectMember } from "./member.mock";

export interface ProjectDetails {
  id: number;
  name: string;
  key: string;
  description: string;

  status: "planning" | "active" | "completed" | "on_hold";

  startDate: string;
  endDate: string;

  progress: number;

  ownerId: number;
  owner: string;

  totalTasks: number;
  completedTasks: number;

  totalMembers: number;

  createdAt: string;
  updatedAt: string;

  members: ProjectMember[];
}

export const projectDetails: ProjectDetails = {
  id: 1,

  name: "Project Management System",

  key: "PMS",

  description:
    "Internal SaaS platform for managing projects, employees, teams, tasks and organizations.",

  status: "active",

  startDate: "2026-06-01",

  endDate: "2026-09-30",

  progress: 65,

  ownerId: 1,

  owner: "John Doe",

  totalTasks: 40,

  completedTasks: 26,

  totalMembers: 5,

  createdAt: "2026-06-01",

  updatedAt: "2026-07-08",

  members: [
    {
      id: 1,
      employeeId: 1,
      name: "John Doe",
      email: "john@example.com",
      designation: "Senior Backend Developer",
      role: "Project Manager",
      status: "active",
    },
    {
      id: 2,
      employeeId: 2,
      name: "Rahul Sharma",
      email: "rahul@example.com",
      designation: "Backend Developer",
      role: "Developer",
      status: "active",
    },
    {
      id: 3,
      employeeId: 6,
      name: "Sarah Johnson",
      email: "sarah@example.com",
      designation: "Senior Frontend Developer",
      role: "Developer",
      status: "active",
    },
    {
      id: 4,
      employeeId: 10,
      name: "Michael Scott",
      email: "michael@example.com",
      designation: "QA Lead",
      role: "QA Engineer",
      status: "active",
    },
    {
      id: 5,
      employeeId: 5,
      name: "Sophia Lee",
      email: "sophia@example.com",
      designation: "API Engineer",
      role: "Developer",
      status: "active",
    },
  ],
};
