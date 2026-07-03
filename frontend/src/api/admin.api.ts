import { api } from "./client";
import type { AdminUser } from "../utils/types";

export const adminApi = {
  listUsers: () => api.get<AdminUser[]>("/admin/users").then(r => r.data),
};
