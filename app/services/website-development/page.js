import ServiceDetailPage from "../../components/ServiceDetailPage";
export const metadata = {
  title: "Business Website Development in Delhi NCR",
  description:
    "Bytrova develops responsive business websites and enquiry journeys for Delhi NCR businesses, with project scope and integrations agreed in advance.",
  alternates: { canonical: "/website-development" },
};
export default function Page() { return <ServiceDetailPage serviceKey="website" />; }