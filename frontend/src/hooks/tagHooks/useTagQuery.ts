import { getTags, getTagBySlug, getTagNames } from "@/api/tagApi";
import { useQuery } from "@tanstack/react-query";

export const useTags = (page: number, limit: number) => {
  return useQuery({
    queryKey: ["tags", page, limit],
    queryFn: () => getTags(page, limit),
    staleTime: 1000 * 30,
  });
};

export const useTagBySlug = (slug: string) => {
  return useQuery({
    queryKey: ["tag", slug],
    queryFn: () => getTagBySlug(slug),
    enabled: !!slug,
    staleTime: 1000 * 30,
  });
};

export const useTagNames = () => {
  return useQuery({
    queryKey: ["tags"],
    queryFn: () => getTagNames(),
    staleTime: 1000 * 30,
  });
};
