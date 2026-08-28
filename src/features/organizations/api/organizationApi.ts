import api from "../../../shared/services/api";
import type { ApiResponse } from "../../../shared/types/api";
import type {
  OrganizationRegisterResponse,
  OrganizationRegisterPayload,
  Organization,
  OrganizationDashboardData,
} from "../types/organization.types";

export const organizationApi = {
  register: async (
    payload: OrganizationRegisterPayload,
  ): Promise<OrganizationRegisterResponse> => {
    const response = await api.post<ApiResponse<Organization>>(
      "api/organizations",
      payload,
    );

    return response.data as OrganizationRegisterResponse;
  },
  dashboard: async (
    organizationId: string,
  ): Promise<ApiResponse<OrganizationDashboardData>> => {
    const response = await api.get<ApiResponse<OrganizationDashboardData>>(
      `api/organizations/${organizationId}/dashboard`,
    );

    return response.data;
  },
};
