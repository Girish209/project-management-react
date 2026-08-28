import api from "../../../shared/services/api";
import type { ApiResponse } from "../../../shared/types/api";
import type { CreateProjectPayload, DeleteProjectResponse, Project, ProjectListResponse, ProjectResponse, UpdateProjectPayload } from "../types/project.types";


export const projectApi = {
    create: async(payload: CreateProjectPayload): Promise<ProjectResponse> => {
        const response = await api.post<ApiResponse<Project>>(
            "api/projects",
            payload
        );

        return response.data as ProjectResponse;
    },

    get: async(): Promise<ProjectListResponse> => {
        const response = await api.get<ProjectListResponse>(
            "api/projects"
        );

        return response.data as ProjectListResponse;
    },

    getOne: async(id: string): Promise<ProjectResponse> => {
        const response = await api.get<ProjectResponse>(
            `api/projects/${id}`
        );

        return response.data as ProjectResponse;
    },

    update: async(id: string, payload: UpdateProjectPayload): Promise<ProjectResponse> => {
        const response = await api.put(
            `api/projects/${id}`,
            payload
        );

        return response.data as ProjectResponse;
    },
    delete: async(id: string): Promise<DeleteProjectResponse> => {
        const response = await api.delete(
            `api/projects/${id}`
        );
        return response.data;
    }
}