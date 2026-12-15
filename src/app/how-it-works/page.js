import SiteFrame from "@/components/layout/SiteFrame";
import HowItWorks from "@/components/sections/storybrand/HowItWorks";

export const metadata = {
	title: "How it works",
	description:
		"Get set up in six steps, then run your HOA on a routine. Free 30-minute review. Illinois condo and HOA management.",
	alternates: { canonical: "/how-it-works" },
	openGraph: {
		title: "How it works | HOA.Help",
		description:
			"Get set up in six steps, then run your HOA on a routine. Free 30-minute review. Illinois condo and HOA management.",
		url: "https://www.hoa.help/how-it-works",
	},
};

export default function HowItWorksPage() {
	return (
		<SiteFrame>
			<HowItWorks />
		</SiteFrame>
	);
}
