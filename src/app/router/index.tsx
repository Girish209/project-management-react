import { createBrowserRouter } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import GuestRoute from "./GuestRoute";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../../features/auth/Pages/Login";
import UserLayout from "../layouts/UserLayout";
// import Dashboard from "../../features/dashboard/Pages/Dashboard";
import Register from "../../features/auth/Pages/Register";
import ForgotPassword from "../../features/auth/Pages/ForgotPassword";
import ResetPassword from "../../features/auth/Pages/ResetPassword";
import ProjectList from "../../features/project/Pages/ProjectList";
import ProjectDetails from "../../features/project/Pages/ProjectDetails";
import OrganizationDashboard from "../../features/organizations/pages/OrganizationDashboard";
import OrganizationRegister from "../../features/organizations/pages/OrganizationRegister";
import OrganizationSettings from "../../features/organizations/pages/OrganizationSettings";
import OrganizationEmployee from "../../features/organizations/pages/OrganizationEmployee";
import OrganizationRole from "../../features/organizations/pages/OrganizationRole";
import OrganizationTeams from "../../features/organizations/pages/OrganizationTeams";
import TeamDetails from "../../features/organizations/pages/TeamDetails";
import Tasks from "../../features/tasks/pages/Tasks";
import Reports from "../../features/reports/pages/Reports";
import Notifications from "../../features/notifications/pages/Notifications";

export const router = createBrowserRouter([
  {
    element: <GuestRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: "/",
            element: <Login />,
          },
          {
            path: "/login",
            element: <Login />,
          },
          {
            path: "/register",
            element: <Register />,
          },
          {
            path: "/forgot-password",
            element: <ForgotPassword />,
          },
          {
            path: "/reset-password/:token",
            element: <ResetPassword />,
          },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: "/organization/register",
            element: <OrganizationRegister />,
          },
        ],
      },
      {
        element: <UserLayout />,
        children: [
          {
            path: "/dashboard",
            element: <OrganizationDashboard />,
          },
          {
            path: "/projects",
            element: <ProjectList />,
          },
          {
            path: "/projects/:id",
            element: <ProjectDetails />,
          },
          {
            path: "/organizations",
            element: <OrganizationDashboard />,
          },
          {
            path: "/settings",
            element: <OrganizationSettings />,
          },
          {
            path: "/employees",
            element: <OrganizationEmployee />,
          },
          {
            path: "/roles",
            element: <OrganizationRole />,
          },
          {
            path: "/teams",
            element: <OrganizationTeams />,
          },
          {
            path: "/teams/:id",
            element: <TeamDetails />,
          },
          {
            path: "/tasks",
            element: <Tasks />,
          },
          {
            path: "/reports",
            element: <Reports />,
          },
          {
            path: "/notifications",
            element: <Notifications />,
          },
        ],
      },
    ],
  },
]);
