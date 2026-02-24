import { useQuery } from "@tanstack/react-query";
import {
  getCompanies,
  getCompanyById,
  getCompanyNames,
} from "@/api/companyApi";

export const useCompanies = (page: number, limit: number) => {
  return useQuery({
    queryKey: ["companies", page, limit],
    queryFn: () => getCompanies(page, limit),
    staleTime: 1000 * 30,
  });
};

export const useCompanyById = (id: number) => {
  return useQuery({
    queryKey: ["company", id],
    queryFn: () => getCompanyById(id),
    enabled: !!id,
  });
};

export const useCompanyNames = () => {
  return useQuery({
    queryKey: ["companies"],
    queryFn: () => getCompanyNames(),
    staleTime: 1000 * 30,
  });
};
