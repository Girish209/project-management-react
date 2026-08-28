import { useMutation, useQuery } from "@tanstack/react-query";
import { projectApi } from "../api/projectApi";
import { notifications } from "@mantine/notifications";
import { queryClient } from "../../../app/providers/queryClient";
import type { AxiosError } from "axios";
import type { ApiValidationErrorResponse } from "../../../shared/types/api";
import type { UpdateProjectPayload } from "../types/project.types";

export const useProject = (id?: string) => {
  const getProjects = useQuery({
    queryKey: ["projects"],
    queryFn: projectApi.get,
  });

  const createProject = useMutation({
    mutationFn: projectApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });
      notifications.show({
        title: "Project Created",
        message: "Project created successfully.",
        color: "green",
      });
    },
    onError: (error: AxiosError<ApiValidationErrorResponse>) => {
      notifications.show({
        title: "Unexpected Error Occured",
        message: error.response?.data?.message ?? "Unable to create project.",
        color: "red",
      });
    },
  });

  const getProject = useQuery({
    queryKey: ["projects", id],
    queryFn: () => projectApi.getOne(id as string),
    enabled: Boolean(id),
  });

  const updateProject = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateProjectPayload }) =>
      projectApi.update(id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });

      queryClient.invalidateQueries({
        queryKey: ["projects", variables.id],
      });

      notifications.show({
        title: "Project Updated",
        message: "Project updated successfully.",
        color: "green",
      });
    },

    onError: (error: AxiosError<ApiValidationErrorResponse>) => {
      notifications.show({
        title: "Unexpected Error Occurred",
        message: error.response?.data?.message ?? "Unable to update project.",
        color: "red",
      });
    },
  });

  const deleteProject = useMutation({
      mutationFn: (id: string) => projectApi.delete(id),

      onSuccess: () => {
        // Refresh project list
        queryClient.invalidateQueries({
          queryKey: ["projects"],
        });

        notifications.show({
          title: "Project Deleted",
          message: "Project deleted successfully.",
          color: "green",
        });
      },

      onError: (error: AxiosError<ApiValidationErrorResponse>) => {
        notifications.show({
          title: "Unexpected Error Occurred",
          message: error.response?.data?.message ?? "Unable to delete project.",
          color: "red",
        });
      },
    });

  return { getProjects, getProject, createProject, updateProject, deleteProject };
};
