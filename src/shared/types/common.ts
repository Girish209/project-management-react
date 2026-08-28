export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  access_token: string;
  organization?: UserOrganization | null;
  created_at?: string;
}

export interface UserOrganization {
  id: string;
  name: string;
  slug: string;
  timezone: string | null;
}
