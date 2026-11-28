export interface Computer {
    id: string;
    name: string;
    workspaceId: string;
}

export interface ComputerRequest {
    name: string;
    workspaceId: string;
}