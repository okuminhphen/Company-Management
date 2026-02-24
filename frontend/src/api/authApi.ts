import API from "@/lib/axios/axios";

const authEndpoint = "/auth";

export const getCurrentUser = async () => {
  const res = await API.get(`${authEndpoint}/profile`);
  console.log(res);
  return res;
};
