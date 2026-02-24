import API from "@/lib/axios/axios";
import { PostPayload } from "@/lib/types/types";

const postEndpoint = "/posts";

export const getPosts = async (page: number, limit: number) => {
  const res = await API.get(postEndpoint, { params: { page, limit } });
  return res.data;
};

export const getPostBySlug = async (slug: string) => {
  const res = await API.get(`${postEndpoint}/${slug}`);
  return res.data;
};

export const createPost = async (data: PostPayload) => {
  const res = await API.post(postEndpoint, data);
  return res.data;
};

export const updatePost = async (id: number, data: PostPayload) => {
  const res = await API.patch(`${postEndpoint}/${id}`, data);
  return res.data;
};

export const deletePost = async (id: number) => {
  const res = await API.delete(`${postEndpoint}/${id}`);
  return res.data;
};

export const deleteManyPosts = async (ids: number[]) => {
  const res = await API.post(`${postEndpoint}/delete-many`, {
    ids,
  });
  return res.data;
};
