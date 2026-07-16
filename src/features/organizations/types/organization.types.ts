export interface Organization {
  id: number;
  name: string;
  slug: string;
  logo?: string;
  ownerId: number;
  plan: "free" | "pro" | "enterprise";
  subscriptionStatus: "trial" | "active" | "expired" | "cancelled";
  maxUsers: number;
  maxProjects: number;
  createdAt: string;
}
