import type { Metadata } from "next";
import { BrokerDashboard } from "@/components/portal/BrokerDashboard";
import { getProjects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Your Projects · Broker Portal",
  robots: { index: false },
};

export default function DashboardPage() {
  return <BrokerDashboard projects={getProjects()} />;
}
