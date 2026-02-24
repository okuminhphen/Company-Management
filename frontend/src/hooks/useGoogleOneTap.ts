import { useEffect } from "react";
import { useLoginGoogleMutation } from "./authHooks/useLoginGoogleMutation";
import { CredentialResponse } from "google-one-tap";
import { useRouter } from "next/navigation";
import { googleLoginConfig } from "@/config/googleLoginConfig";
import { toast } from "react-toastify";

export const useGoogleOneTap = () => {
  const loginMutation = useLoginGoogleMutation();
  const router = useRouter();
  useEffect(() => {
    window.handleLoginWithGoogle = (response: CredentialResponse) => {
      const token = response.credential;

      loginMutation.mutate(token, {
        onSuccess: (data) => {
          console.log(data);
          localStorage.setItem("token", data.access_token);
          toast.success("Login success");
          router.push("/dashboard");
        },
        onError: () => {
          toast.error("Failed to login");
        },
      });
    };

    if (window.google && window.google.accounts) {
      window.google.accounts.id.initialize({
        client_id: googleLoginConfig.clientId,
        callback: window.handleLoginWithGoogle,
      });
      window.google.accounts.id.prompt();
    }
  }, []);
};
