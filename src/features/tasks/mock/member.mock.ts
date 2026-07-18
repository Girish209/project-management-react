export interface ProjectMember {
  id: number;
  employeeId: number;
  name: string;
  email: string;
  designation: string;
  role: string;
  avatar?: string;
  status: "active" | "inactive";
}

export const projectMembers: ProjectMember[] = [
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
];
