import type { Metadata } from "next";
import { PortalLogIn } from "@/components/portal/PortalLogIn";

export const metadata: Metadata = {
  title: "Log In · Broker Portal",
  description: "Captain's central portal for registered brokers.",
};

export default function BrokerPortalPage() {
  return <PortalLogIn />;
}
