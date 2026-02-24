import { getTopics, getTopicBySlug, getTopicNames } from "@/api/topicApi";
import { useQuery } from "@tanstack/react-query";

export const useTopics = (page: number, limit: number) => {
  return useQuery({
    queryKey: ["topics", page, limit],
    queryFn: () => getTopics(page, limit),
    staleTime: 1000 * 30,
  });
};

export const useTopicBySlug = (slug: string) => {
  return useQuery({
    queryKey: ["topic", slug],
    queryFn: () => getTopicBySlug(slug),
    enabled: !!slug,
    staleTime: 1000 * 30,
  });
};

export const useTopicNames = () => {
  return useQuery({
    queryKey: ["topics"],
    queryFn: () => getTopicNames(),
    staleTime: 1000 * 30,
  });
};
