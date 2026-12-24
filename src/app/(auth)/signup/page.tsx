import type { Metadata } from "next";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create a Payriff account and start accepting online payments.",
};

export default function SignupPage() {
  return <SignupForm />;
}
