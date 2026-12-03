import type { Metadata } from "next";
import { AuthScreen } from "../auth/auth-screen";

export const metadata: Metadata = {
  title: "Get started | Axevio AI",
  description: "Create your Axevio AI account.",
};

export default function SignUpPage() {
  return <AuthScreen mode="sign-up" />;
}
