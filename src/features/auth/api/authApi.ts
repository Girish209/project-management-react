import api from "../../../shared/services/api";
import type { ApiResponse } from "../../../shared/types/api";
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
} from "../types/auth.types";

export const authApi = {
  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    const response = await api.post<ApiResponse<User>>(
      "/api/auth/login",
      payload,
    );
    return response.data as AuthResponse;
  },

  register: async (payload: RegisterPayload): Promise<AuthResponse> => {
    const response = await api.post<ApiResponse<User>>(
      "/api/auth/register",
      payload,
    );
    return response.data as AuthResponse;
  },
};

// User is imported only as a runtime type for the API response generic.
// This keeps the response shape aligned with the backend contract.
type User = AuthResponse["data"];
