import SiteFrame from "@/components/layout/SiteFrame";
import AreasDirectory from "@/components/sections/areas/AreasDirectory";

export const metadata = {
	title: "Areas we serve",
	description:
		"In person across Chicagoland. Remote management across the Midwest. Condo and HOA management, free 30-minute review.",
	alternates: { canonical: "/areas" },
	openGraph: {
		title: "Areas we serve | HOA.Help",
		description:
			"In person across Chicagoland. Remote management across the Midwest.",
		url: "https://www.hoa.help/areas",
	},
};

export default function AreasPage() {
	return (
		<SiteFrame>
			<AreasDirectory />
		</SiteFrame>
	);
}
