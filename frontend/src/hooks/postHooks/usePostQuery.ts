import { getPostBySlug, getPosts } from "@/api/postApi";
import { useQuery } from "@tanstack/react-query";

export const usePosts = (page: number, limit: number) => {
  return useQuery({
    queryKey: ["posts", page, limit],
    queryFn: () => getPosts(page, limit),
    staleTime: 1000 * 30,
  });
};

export const usePostBySlug = (slug: string) => {
  return useQuery({
    queryKey: ["post", slug],
    queryFn: () => getPostBySlug(slug),
    enabled: !!slug,
    staleTime: 1000 * 30,
  });
};
