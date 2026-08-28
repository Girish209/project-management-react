import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../../app/store/hooks";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { organizationApi } from "../api/organizationApi";
import { setOrganization } from "../../../app/store/slices/organizationSlice";
import { notifications } from "@mantine/notifications";
import type { ApiValidationErrorResponse } from "../../../shared/types/api";
import type { OrganizationRegisterPayload } from "../types/organization.types";

export const useOrganization = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const registerOrganization = useMutation({
    mutationFn: organizationApi.register,
    onSuccess: (response) => {
      dispatch(setOrganization(response.data));

      notifications.show({
        title: "Registered Successfully",
        message: response.message,
        color: "green",
      });

      navigate("/dashboard", { replace: true });
    },
    onError: (error: AxiosError<ApiValidationErrorResponse>) => {
      notifications.show({
        title: "Unexpected Error Occured",
        message: error.response?.data?.message ?? "Unable to sign in.",
        color: "red",
      });
    },
  });

  return {
    registerOrganization,
  };
};

export type { OrganizationRegisterPayload };
