import { type Project } from "../types/project.types";

export const projects: Project[] = [
  {
    id: "1",
    name: "Project Management System",
    key: "PMS",
    description: "Internal project management platform",
    status: "active",
    startDate: "2026-06-01",
    endDate: "2026-09-30",
    // progress: 65,
    // ownerId: 1,
    memberCount: 5,
    taskCount: 40,
    completedTaskCount: 26,
    createdAt: "2026-06-01",
    updatedAt: "2026-06-20",
  },
  {
    id: 2,
    name: "College Management System",
    key: "CMS",
    description: "Internal college data management platform",
    status: "on_hold",
    startDate: "2026-05-01",
    endDate: "2026-09-30",
    progress: 80,
    ownerId: 1,
    memberCount: 5,
    taskCount: 20,
    completedTaskCount: 6,
    createdAt: "2026-05-01",
    updatedAt: "2026-06-20",
  },
];

export const projectDetails: Project = {
  id: 1,
  name: "Project Management System",
  key: "PMS",
  description:
    "A modern project management platform built with React, TypeScript, Mantine, Laravel and MySQL.",

  status: "active",

  startDate: "2026-06-01",
  endDate: "2026-09-30",

  progress: 65,

  ownerId: 1,

  memberCount: 5,
  taskCount: 40,
  completedTaskCount: 26,

  createdAt: "2026-06-01",
  updatedAt: "2026-06-20",
};