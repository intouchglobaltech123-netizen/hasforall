import type { Metadata } from "next";
import { AccessView } from "@/views/pages/AccessView";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create a HASforall account.",
  robots: { index: false },
};

export default function Page() {
  return <AccessView mode="signup" />;
}
