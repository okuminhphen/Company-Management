import { getUsers, getUserBySlug } from "@/api/userApi";
import { useQuery } from "@tanstack/react-query";

export const useUsers = (page: number, limit: number) => {
  return useQuery({
    queryKey: ["users", page, limit],
    queryFn: () => getUsers(page, limit),
    staleTime: 1000 * 30,
  });
};

export const useUserBySlug = (slug: string) => {
  return useQuery({
    queryKey: ["user", slug],
    queryFn: () => getUserBySlug(slug),
    enabled: !!slug,
    staleTime: 1000 * 30,
  });
};
