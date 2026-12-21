export type Sprint = {
    id: number;
    name: string;
    goal: string;
    status: string
    project_id: number;
    starts_at: string;
    ends_at: string;
    created_at: string;
    updated_at: string;
}

export type CreateSprintPayload = {
    name: string;
    goal: string;
    starts_at: string;
    ends_at: string;
}

export type GetSprintsResponse = {
    status: string;
    message: string;
    data: {
        sprints: Sprint[]
    }
}