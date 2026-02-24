import { useMutation } from "@tanstack/react-query";
import API from "@/lib/axios/axios";

export const useLoginGoogleMutation = () => {
  return useMutation({
    mutationFn: async (token: string) => {
      const res = await API.post("/auth/google-login", { token });
      console.log(res.data);
      return res.data;
    },
  });
};
