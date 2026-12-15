import SiteFrame from "@/components/layout/SiteFrame";
import AreaHub from "@/components/sections/areas/AreaHub";
import { getMetro, metros } from "@/libs/areas";
import { notFound } from "next/navigation";

export function generateStaticParams() {
	return metros.map((metro) => ({ metro: metro.slug }));
}

export async function generateMetadata({ params }) {
	const { metro: slug } = await params;
	const metro = getMetro(slug);
	if (!metro) return {};
	return {
		title: metro.title,
		description: metro.description,
		alternates: { canonical: `/areas/${metro.slug}` },
		openGraph: {
			title: `${metro.title} | HOA.Help`,
			description: metro.description,
			url: `https://www.hoa.help/areas/${metro.slug}`,
		},
	};
}

export default async function MetroPage({ params }) {
	const { metro: slug } = await params;
	const metro = getMetro(slug);
	if (!metro) notFound();
	return (
		<SiteFrame>
			<AreaHub metro={metro} />
		</SiteFrame>
	);
}
