import { permissions } from "./permissions.mock";

export const roles = [
  {
    id: 1,
    name: "Organization Admin",
    description: "Full access to organization resources.",
    color: "red",
    isSystem: true,
    membersCount: 1,
    createdAt: "2026-06-01",
    permissions: permissions,
  },

  {
    id: 2,
    name: "Project Manager",
    description: "Manage projects, tasks and teams.",
    color: "blue",
    isSystem: true,
    membersCount: 3,
    createdAt: "2026-06-01",
    permissions: permissions.filter((p) =>
      [
        "dashboard.view",
        "project.view",
        "project.create",
        "project.update",
        "task.view",
        "task.create",
        "task.update",
        "employee.view",
        "team.view",
        "team.create",
        "team.update",
        "report.view",
      ].includes(p.name),
    ),
  },

  {
    id: 3,
    name: "Developer",
    description: "Work on assigned tasks.",
    color: "green",
    isSystem: true,
    membersCount: 8,
    createdAt: "2026-06-01",
    permissions: permissions.filter((p) =>
      ["dashboard.view", "project.view", "task.view", "task.update"].includes(
        p.name,
      ),
    ),
  },

  {
    id: 4,
    name: "QA Engineer",
    description: "Test projects and manage testing tasks.",
    color: "yellow",
    isSystem: true,
    membersCount: 4,
    createdAt: "2026-06-01",
    permissions: permissions.filter((p) =>
      [
        "dashboard.view",
        "project.view",
        "task.view",
        "task.update",
        "report.view",
      ].includes(p.name),
    ),
  },

  {
    id: 5,
    name: "UI/UX Designer",
    description: "Design application interfaces.",
    color: "violet",
    isSystem: false,
    membersCount: 2,
    createdAt: "2026-06-15",
    permissions: permissions.filter((p) =>
      ["dashboard.view", "project.view", "task.view"].includes(p.name),
    ),
  },
];
