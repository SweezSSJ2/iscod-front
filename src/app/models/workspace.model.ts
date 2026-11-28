export interface Workspace {
    id: string;
    officeId: string;
    code: string;
    name: string;
    capacity: number;
}

export interface WorkspaceRequest {
    code: string;
    name: string;
    capacity: number;
}