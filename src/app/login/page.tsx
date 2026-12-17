import type { Metadata } from "next";
import { AccessView } from "@/views/pages/AccessView";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to HASforall.",
  robots: { index: false },
};

export default function Page() {
  return <AccessView mode="login" />;
}
