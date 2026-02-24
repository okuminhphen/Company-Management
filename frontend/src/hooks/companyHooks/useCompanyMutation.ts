import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCompany, updateCompany, deleteCompany } from "@/api/companyApi";

export const useCreateCompany = () => {
  
  return useMutation({
    mutationFn: (data: FormData) => createCompany(data),
  });
};

export const useUpdateCompany = () => {
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: FormData }) =>
      updateCompany(id, data),
  });
};

export const useDeleteCompany = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteCompany(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["companies"] });
    },
  });
};
