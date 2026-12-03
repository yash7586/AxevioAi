import type { Metadata } from "next";
import { AuthScreen } from "../auth/auth-screen";

export const metadata: Metadata = {
  title: "Reset password | Axevio AI",
  description: "Reset your Axevio AI account password.",
};

export default function ForgotPasswordPage() {
  return <AuthScreen mode="forgot-password" />;
}
