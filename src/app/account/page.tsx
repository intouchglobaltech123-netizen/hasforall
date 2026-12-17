import type { Metadata } from "next";
import { AccountView } from "@/views/pages/AccountView";

export const metadata: Metadata = {
  title: "Your account",
  description: "Your HASforall account.",
  robots: { index: false },
};

export default function Page() {
  return <AccountView />;
}
