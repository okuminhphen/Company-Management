import API from "@/lib/axios/axios";

const userEndpoint = "/users";

export const getUsers = async (page = 1, limit = 10) => {
  const res = await API.get(userEndpoint, { params: { page, limit } });
  return res.data;
};

export const getUserBySlug = async (slug: string) => {
  const res = await API.get(`${userEndpoint}/${slug}`);
  return res.data;
};

export const createUser = async (data: object) => {
  const res = await API.post(userEndpoint, data);
  return res.data;
};

export const updateUser = async (id: number, data: object) => {
  const res = await API.patch(`${userEndpoint}/${id}`, data);
  return res.data;
};

export const deleteUser = async (id: number) => {
  const res = await API.delete(`${userEndpoint}/${id}`);
  return res.data;
};

export const deleteManyUsers = async (ids: number[]) => {
  const res = await API.post(`${userEndpoint}/delete-many`, { ids });
  return res.data;
};
