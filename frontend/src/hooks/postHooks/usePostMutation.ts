import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPost, updatePost } from "@/api/postApi";
import { PostPayload } from "@/lib/types/types";

export const useCreatePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createPost,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });
};

export const useUpdatePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: PostPayload }) =>
      updatePost(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });
};
