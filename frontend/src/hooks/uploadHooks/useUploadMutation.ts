import { useMutation, useQueryClient } from "@tanstack/react-query";
import { uploadImages } from "@/api/uploadApi";

export const useUploadImages = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: uploadImages,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["images"] }),
  });
};
