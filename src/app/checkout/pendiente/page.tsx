import type { Metadata } from "next";
import { CheckoutDisabled } from "@/components/CheckoutDisabled";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function CheckoutPendingPage() {
  return <CheckoutDisabled />;
}
