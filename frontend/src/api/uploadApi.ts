import API from "@/lib/axios/axios";

const uploadEndpoint = "/upload";

export const uploadImages = async (
  filesFormData: FormData,
  folder = "posts"
) => {
  const res = await API.post(
    `${uploadEndpoint}/images?folder=${folder}`,
    filesFormData
  );
  return res.data;
};
