import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTag, updateTag, deleteTag, deleteManyTags } from "@/api/tagApi";

export const useCreateTag = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTag,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tags"] }),
  });
};

export const useUpdateTag = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: { name: string } }) =>
      updateTag(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tags"] }),
  });
};

export const useDeleteTag = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTag,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tags"] }),
  });
};

export const useDeleteManyTags = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteManyTags,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tags"] }),
  });
};
