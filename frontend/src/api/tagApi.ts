import API from "@/lib/axios/axios";

const tagEndpoint = "/tags";

export const getTags = async (page: number, limit: number) => {
  const res = await API.get(tagEndpoint, { params: { page, limit } });
  return res.data;
};

export const getTagBySlug = async (slug: string) => {
  const res = await API.get(`${tagEndpoint}/${slug}`);
  return res.data;
};

export const createTag = async (data: { name: string }) => {
  const res = await API.post(tagEndpoint, data);
  return res.data;
};

export const updateTag = async (id: number, data: { name: string }) => {
  const res = await API.patch(`${tagEndpoint}/${id}`, data);
  return res.data;
};

export const deleteTag = async (id: number) => {
  const res = await API.delete(`${tagEndpoint}/${id}`);
  return res.data;
};

export const deleteManyTags = async (ids: number[]) => {
  const res = await API.post(`${tagEndpoint}/delete-many`, {
    ids,
  });
  return res.data;
};

export const getTagNames = async () => {
  const res = await API.get(`${tagEndpoint}/names`);
  return res.data;
};
