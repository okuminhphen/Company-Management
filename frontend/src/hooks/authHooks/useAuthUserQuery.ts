import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "@/api/authApi";

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ["current_user"],
    queryFn: () => getCurrentUser(),
    staleTime: 5 * 60 * 1000,
  });
};
