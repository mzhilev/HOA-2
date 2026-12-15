import Footer from "@/components/layout/footer/Footer";
import Header from "@/components/layout/header/Header";
import HeroInner from "@/components/sections/hero/HeroInner";
import PrivacyPrimary from "@/components/sections/others/PrivacyPrimary";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";

export const metadata = {
	title: "Privacy Policy",
	description:
		"Privacy Policy of MKZ Management LLC, doing business as HOA.Help - text messaging consent, what we collect, how we use and store it, and your rights.",
	alternates: {
		canonical: "/privacy",
	},
	openGraph: {
		title: "Privacy Policy | HOA.Help",
		description:
			"Privacy Policy of MKZ Management LLC, doing business as HOA.Help - text messaging consent, what we collect, how we use and store it, and your rights.",
		url: "https://www.hoa.help/privacy",
		images: [
			{
				url: "/images/og/hoa-help-og.png",
				width: 1200,
				height: 630,
				alt: "HOA.Help",
			},
		],
	},
};

export default function Privacy() {
	return (
		<div>
			<Header />
			<Header isStickyHeader={true} />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>
						<HeaderSpace />
						<HeroInner title={"Privacy Policy"} text={"Privacy Policy"} />
						<PrivacyPrimary />
					</main>
					<Footer />
				</div>
			</div>
			<ClientWrapper />
		</div>
	);
}
