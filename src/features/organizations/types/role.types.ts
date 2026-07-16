export interface Permission {
  id: number;
  name: string;
  displayName: string;
  module: string;
}

export interface Role {
  id: number;
  name: string;
  description: string;
  color: string;
  isSystem: boolean;
  membersCount: number;
  createdAt: string;
  permissions: Permission[];
}
