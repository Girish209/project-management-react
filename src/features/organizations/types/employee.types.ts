export type EmployeeStatus = "invited" | "active" | "disabled";

export interface OrganizationEmployee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  employeeId?: string;
  department: string;
  designation: string;
  role: string;
  team: string;
  joiningDate: string;
  status: EmployeeStatus;
  avatar?: string;
  invitedAt?: string;
  invitationExpiresAt?: string;
  createdAt: string;
  updatedAt: string;
}
