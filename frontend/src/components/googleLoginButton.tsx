"use client";

import { useGoogleLogin } from "@react-oauth/google";
import { useLoginGoogleMutation } from "@/hooks/authHooks/useLoginGoogleMutation";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { toast } from "react-toastify";

const GoogleLoginButton = () => {
  const loginMutation = useLoginGoogleMutation();
  const router = useRouter();

  const handleLogin = useGoogleLogin({
    flow: "implicit",
    onSuccess: (tokenResponse) => {
      loginMutation.mutate(tokenResponse.access_token, {
        onSuccess: (data) => {
          localStorage.setItem("token", data.accessToken);
          router.push("/dashboard");
        },
        onError: () => {
          toast.error("Failed to login with google");
        },
      });
    },
  });

  return (
    <Button
      type="button"
      onClick={() => handleLogin()}
      className="w-full text-center py-2 border flex items-center justify-center border-slate-200 bg-gray-100 rounded-lg text-slate-700 hover:border-slate-400 hover:text-slate-900 hover:shadow transition duration-150"
    >
      <Image
        src="https://www.svgrepo.com/show/355037/google.svg"
        className="mr-2"
        alt="Google Icon"
        width={30}
        height={50}
      />
      <span className="dark:text-gray-300">Login with Google</span>
    </Button>
  );
};

export default GoogleLoginButton;
