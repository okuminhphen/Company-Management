import API from "@/lib/axios/axios";

const companyEndpoint = "/companies";

export const createCompany = async (data: FormData) => {
  const res = await API.post(companyEndpoint, data);
  return res.data;
};

export const updateCompany = async (id: number, data: FormData) => {
  const res = await API.patch(`${companyEndpoint}/${id}`, data);
  return res.data;
};

export const getCompanies = async (page: number, limit: number) => {
  const res = await API.get(companyEndpoint, { params: { page, limit } });
  return res.data;
};

export const getCompanyById = async (id: number) => {
  const res = await API.get(`${companyEndpoint}/${id}`);
  return res.data;
};

export const deleteCompany = async (id: number) => {
  const res = await API.delete(`${companyEndpoint}/${id}`);
  return res.data;
};

export const getCompanyNames = async () => {
  const res = await API.get(`${companyEndpoint}/names`);
  return res.data;
};
