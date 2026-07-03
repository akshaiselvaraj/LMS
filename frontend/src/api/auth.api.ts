import { api } from "./client";
import type { User } from "../utils/types";

interface AuthResponse { token: string; user: User; }

export const authApi = {
  register: (data: { name: string; email: string; password: string; role: "STUDENT" | "INSTRUCTOR" }) =>
    api.post<AuthResponse>("/auth/register", data).then(r => r.data),
  login: (data: { email: string; password: string }) =>
    api.post<AuthResponse>("/auth/login", data).then(r => r.data),
  me: () => api.get<User>("/auth/me").then(r => r.data),
};
