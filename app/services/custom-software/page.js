import ServiceDetailPage from "../../components/ServiceDetailPage";
export const metadata = {
  title: "Custom Software Development",
  description:
    "Scope and build business software around a defined workflow, with deliverables, integrations and milestones agreed before development.",
  alternates: { canonical: "/custom-software-development" },
};
export default function Page() { return <ServiceDetailPage serviceKey="software" />; }