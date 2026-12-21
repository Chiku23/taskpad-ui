import { axiosInstance } from "../../../lib/apiClient";
import type { CreateSprintPayload, GetSprintsResponse } from "../types/sprintTypes";

export const getSprints = async(projectSlug: string): Promise<GetSprintsResponse> => {
    return await axiosInstance.get(`/project/${projectSlug}/sprints`);
}

export const createSprint = async({projectSlug, sprintFormData}: {projectSlug: string, sprintFormData: CreateSprintPayload}) => {
    return await axiosInstance.post(`/project/${projectSlug}/sprints`, sprintFormData);
}

export const getSprint = async(sprintId: number) => {
    return await axiosInstance.get(`/sprints/${sprintId}`);
}

export const updateSprint = async(sprintId: number) => {
    return await axiosInstance.put(`/sprints/${sprintId}`);
}
export const deleteSprint = async(sprintId: number) => {
    return await axiosInstance.delete(`/sprints/${sprintId}`);
}

export const activeSprint = async(sprintId: number) => {
    return await axiosInstance.post(`/sprints/${sprintId}/start`);
}
export const completeSprint = async(sprintId: number) => {
    return await axiosInstance.post(`/sprints/${sprintId}/complete`);
}

