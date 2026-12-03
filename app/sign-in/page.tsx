import type { Metadata } from "next";
import { AuthScreen } from "../auth/auth-screen";

export const metadata: Metadata = {
  title: "Sign in | Axevio AI",
  description: "Sign in to your Axevio AI account.",
};

export default function SignInPage() {
  return <AuthScreen mode="sign-in" />;
}
