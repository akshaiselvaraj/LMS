import { useQuery } from "@tanstack/react-query";
import { adminApi } from "../api/admin.api";

export const useAdminUsers = () =>
  useQuery({ queryKey: ["admin", "users"], queryFn: adminApi.listUsers });
