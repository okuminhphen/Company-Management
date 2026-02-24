import API from "@/lib/axios/axios";

const topicEndpoint = "/topics";

export const getTopics = async (page: number, limit: number) => {
  const res = await API.get(topicEndpoint, { params: { page, limit } });
  return res.data;
};

export const getTopicBySlug = async (slug: string) => {
  const res = await API.get(`${topicEndpoint}/${slug}`);
  return res.data;
};

export const createTopic = async (data: { name: string }) => {
  const res = await API.post(topicEndpoint, data);
  return res.data;
};

export const updateTopic = async (id: number, data: { name: string }) => {
  const res = await API.patch(`${topicEndpoint}/${id}`, data);
  return res.data;
};

export const deleteTopic = async (id: number) => {
  const res = await API.delete(`${topicEndpoint}/${id}`);
  return res.data;
};

export const deleteManyTopics = async (ids: number[]) => {
  const res = await API.post(`${topicEndpoint}/delete-many`, {
    ids,
  });
  return res.data;
};

export const getTopicNames = async () => {
  const res = await API.get(`${topicEndpoint}/names`);
  return res.data;
};
