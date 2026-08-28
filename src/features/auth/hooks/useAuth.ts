import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { notifications } from "@mantine/notifications";
import type { AxiosError } from "axios";

import { useAppDispatch } from "../../../app/store/hooks";
import { setCredentials } from "../../../app/store/slices/authSlice";
import { setOrganizationContext } from "../../../app/store/slices/organizationSlice";
import type { ApiValidationErrorResponse } from "../../../shared/types/api";
import { authApi } from "../api/authApi";
import type { LoginPayload, RegisterPayload } from "../types/auth.types";

export const useAuth = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const redirectAfterAuth = () => {
    const hasOrganization = Boolean(localStorage.getItem("organizationId"));
    const isEmployee = localStorage.getItem("isEmployee") === "true";

    if (!hasOrganization && !isEmployee) {
      navigate("/organization/register", { replace: true });
      return;
    }

    navigate("/dashboard", { replace: true });
  };

  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (response) => {
      const token = response.data.access_token;

      dispatch(
        setCredentials({
          token,
          user: response.data,
        }),
      );

      if (response.data.organization) {
        dispatch(setOrganizationContext(response.data.organization));
      }

      notifications.show({
        title: "Welcome back",
        message: response.message,
        color: "green",
      });

      redirectAfterAuth();
    },
    onError: (error: AxiosError<ApiValidationErrorResponse>) => {
      notifications.show({
        title: "Login failed",
        message: error.response?.data?.message ?? "Unable to sign in.",
        color: "red",
      });
    },
  });

  const registerMutation = useMutation({
    mutationFn: authApi.register,
    onSuccess: (response) => {
      const token = response.data.access_token;

      dispatch(
        setCredentials({
          token,
          user: response.data,
        }),
      );

      notifications.show({
        title: "Account created",
        message: response.message,
        color: "green",
      });

      redirectAfterAuth();
    },
    onError: (error: AxiosError<ApiValidationErrorResponse>) => {
      notifications.show({
        title: "Registration failed",
        message: error.response?.data?.message ?? "Unable to create account.",
        color: "red",
      });
    },
  });

  return {
    loginMutation,
    registerMutation,
  };
};

export type { LoginPayload, RegisterPayload };
