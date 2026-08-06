import api from "./api";

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    access_token: string;
    token_type: string;
}

export interface User {
    id: string;
    email: string;
    full_name: string;
    is_active: boolean;
    is_superuser: boolean;
}
export interface RegisterRequest {
    email: string;
    full_name: string;
    password: string;
    organization_name: string;
}

export async function login(
    credentials: LoginRequest
): Promise<LoginResponse> {
    const response = await api.post(
        "/auth/login",
        credentials
    );

    return response.data;
}

export async function getCurrentUser(): Promise<User> {
    const response = await api.get("/auth/me");

    return response.data;
}
export async function register(
    data: RegisterRequest,
) {
    const response = await api.post(
        "/auth/register",
        data,
    );

    return response.data;
}