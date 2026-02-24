import type { CredentialResponse } from "google-one-tap";

declare global {
  interface Window {
    handleLoginWithGoogle?: (response: CredentialResponse) => void;
  }
}
