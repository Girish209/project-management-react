import {
  IconLayoutDashboard,
  IconFolder,
  IconChecklist,
  IconUsersGroup,
  IconChartBar,
  IconSettings,
} from "@tabler/icons-react";

import type { NavItem } from "../types/navigation.types";

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: IconLayoutDashboard,
  },
  {
    label: "Projects",
    path: "/projects",
    icon: IconFolder,
  },
  {
    label: "Organizations",
    path: "/organizations",
    icon: IconChecklist,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: IconUsersGroup,
  },
  {
    label: "Employees",
    path: "/employees",
    icon: IconChartBar,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: IconSettings,
  },
  {
    label: "Roles",
    path: "/roles",
    icon: IconSettings,
  },
  {
    label: "Teams",
    path: "/teams",
    icon: IconSettings,
  },
  {
    label: "Tasks",
    path: "/tasks",
    icon: IconSettings,
  },
  {
    label: "Reports",
    path: "/reports",
    icon: IconSettings,
  },
  {
    label: "Notifications",
    path: "/notifications",
    icon: IconSettings,
  },
];
