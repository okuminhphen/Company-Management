import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createTopic,
  updateTopic,
  deleteTopic,
  deleteManyTopics,
} from "@/api/topicApi";

export const useCreateTopic = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTopic,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["topics"] }),
  });
};

export const useUpdateTopic = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: { name: string } }) =>
      updateTopic(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["topics"] }),
  });
};

export const useDeleteTopic = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTopic,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["topics"] }),
  });
};

export const useDeleteManyTopics = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteManyTopics,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["topics"] }),
  });
};
