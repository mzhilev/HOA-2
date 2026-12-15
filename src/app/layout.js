import Script from "next/script";
import AnalyticsEvents from "@/components/shared/analytics/AnalyticsEvents";
import { Mona_Sans } from "next/font/google";
import "react-range-slider-input/dist/style.css";
import "./assets/css/animate.min.css";
import "./assets/css/bexon-icons.css";
import "./assets/css/bootstrap.min.css";
import "./assets/css/font-awesome-pro.min.css";
import "./assets/css/glightbox.min.css";
import "./assets/css/meanmenu.css";
import "./assets/css/nice-select2.css";
import "./assets/css/odometer-theme-default.css";
import "./globals.scss";

const bodyFont = Mona_Sans({
	variable: "--tj-ff-body",
	subsets: ["latin"],
	weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
	style: ["normal", "italic"],
	display: "swap",
});
const headingFont = Mona_Sans({
	variable: "--tj-ff-heading",
	subsets: ["latin"],
	weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
	style: ["normal", "italic"],
	display: "swap",
});

export const metadata = {
	title: {
		default:
			"HOA & Condo Association Management | Chicagoland and the Midwest | HOA.Help",
		template: "%s | HOA.Help",
	},
	description:
		"In person across Chicagoland, remote management across the Midwest. Free 30-minute HOA review.",
	keywords: [
		"HOA management",
		"condo association management",
		"self-managed HOA",
		"HOA management company Illinois",
		"Northern Illinois HOA management",
		"Chicago condo management",
		"Rosemont HOA management",
		"Schiller Park condominium management",
		"north suburbs HOA management",
		"HOA assessment collections",
		"HOA accounting",
		"reserve-first budgeting",
	],
	metadataBase: new URL("https://www.hoa.help"),
	verification: {
		other: {
			"msvalidate.01": "F3AB7EDAD0611DD3BF2279B4770E5F2D",
		},
	},
	alternates: {
		canonical: "/",
	},
	openGraph: {
		title: "HOA & Condo Association Management | Chicagoland and the Midwest | HOA.Help",
		description:
			"In person across Chicagoland, remote management across the Midwest. Free 30-minute HOA review.",
		url: "https://www.hoa.help",
		siteName: "HOA.Help",
		images: [
			{
				url: "/images/og/hoa-help-og.png",
				width: 1200,
				height: 630,
				alt: "HOA.Help - Make your assessments predictable, not special.",
			},
		],
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "HOA & Condo Association Management | Chicagoland and the Midwest | HOA.Help",
		description:
			"In person across Chicagoland, remote management across the Midwest. Free 30-minute HOA review.",
		images: ["/images/og/hoa-help-og.png"],
	},
	icons: {
		icon: "/images/logos/hoa-favicon.png",
	},
};

const organizationSchema = {
	"@context": "https://schema.org",
	"@type": "ProfessionalService",
	"@id": "https://www.hoa.help/#organization",
	name: "HOA.Help",
	legalName: "MKZ Management LLC",
	url: "https://www.hoa.help",
	logo: "https://www.hoa.help/images/logos/hoa-help-logo.webp",
	image: "https://www.hoa.help/images/og/hoa-help-og.png",
	telephone: "+1-847-773-0026",
	email: "hello@hoa.help",
	priceRange: "Starting from $250 per month",
	address: {
		"@type": "PostalAddress",
		streetAddress: "10700 W Higgins Rd, Suite 270",
		addressLocality: "Rosemont",
		addressRegion: "IL",
		postalCode: "60018",
		addressCountry: "US",
	},
	geo: {
		"@type": "GeoCoordinates",
		latitude: 41.9797,
		longitude: -87.8619,
	},
	// TODO(mike): confirm the public business address. Rosemont is kept.
	// IDFPR lists Elk Grove Village as the address of record.
	areaServed: [
		{ "@type": "State", name: "Illinois" },
		{ "@type": "City", name: "Chicago" },
		{ "@type": "City", name: "Rosemont" },
		{ "@type": "City", name: "Schiller Park" },
		{ "@type": "City", name: "Evanston" },
		{ "@type": "City", name: "Skokie" },
		{ "@type": "City", name: "Schaumburg" },
		{ "@type": "City", name: "Arlington Heights" },
		{ "@type": "City", name: "Palatine" },
		{ "@type": "City", name: "Milwaukee" },
		{ "@type": "City", name: "Detroit" },
		{ "@type": "City", name: "Grand Rapids" },
		{ "@type": "City", name: "Davenport" },
		{ "@type": "City", name: "St. Louis" },
	],
	sameAs: [
		"https://g.page/r/CYdU1Z2O3AVaEBM/review",
		"https://app.hoa.help",
	],
	description:
		"In person across Chicagoland. Remote management across the Midwest. A real person always answers the phone. Emails and issues are resolved within 24-48 hours.",
};

export default function RootLayout({ children }) {
	return (
		<html lang="en" data-scroll-behavior="smooth" dir="ltr">
			<body className={`${bodyFont.variable} ${headingFont.variable}`}>
				{children}
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(organizationSchema),
					}}
				/>
				<Script
					src="https://www.googletagmanager.com/gtag/js?id=G-C6WKSXZYHN"
					strategy="afterInteractive"
				/>
				<Script id="ga4-init" strategy="afterInteractive">
					{`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-C6WKSXZYHN');`}
				</Script>
				<AnalyticsEvents />
			</body>
		</html>
	);
}
