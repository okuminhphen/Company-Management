// components/GoogleProviderWrapper.tsx
"use client";

import { GoogleOAuthProvider } from "@react-oauth/google";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";

import { googleLoginConfig } from "@/config/googleLoginConfig";

export default function GoogleProviderWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <GoogleOAuthProvider clientId={googleLoginConfig.clientId!}>
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      </GoogleOAuthProvider>
    </>
  );
}
