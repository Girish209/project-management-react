export interface TeamMember {
  id: number;
  employeeId: number;
  name: string;
  email: string;
  designation: string;
  role: string;
  avatar?: string;
  status: "active" | "inactive";
}

export interface TeamActivity {
  id: number;
  type: "created" | "member_added" | "member_removed" | "lead_changed";
  description: string;
  createdBy: string;
  createdAt: string;
}

export interface Team {
  id: number;
  name: string;
  description: string;
  department: string;
  teamLeadId: number;
  teamLead: string;
  memberCount: number;
  status: "active" | "inactive";
  createdAt: string;
  updatedAt: string;

  members: TeamMember[];
  activity: TeamActivity[];
}
