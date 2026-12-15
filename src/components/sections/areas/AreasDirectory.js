import MetroPlaces from "@/components/sections/areas/MetroPlaces";
import OpenMetroFromHash from "@/components/sections/areas/OpenMetroFromHash";
import { metros } from "@/libs/areas";
import {
	BOOK_CTA,
	BOOK_URL,
	COVERAGE,
	PHONE_DISPLAY,
	PHONE_TEL,
} from "@/libs/siteCopy";
import Link from "next/link";

const AreasDirectory = () => {
	const breadcrumb = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: "Home",
				item: "https://www.hoa.help/",
			},
			{
				"@type": "ListItem",
				position: 2,
				name: "Areas we serve",
				item: "https://www.hoa.help/areas",
			},
		],
	};

	return (
		<>
			<section className="sb-band">
				<span className="sb-eyebrow">Areas</span>
				<h1>Areas we serve.</h1>
				<p>
					{COVERAGE} Call{" "}
					<a href={PHONE_TEL} style={{ color: "#fff", textDecoration: "underline" }}>
						{PHONE_DISPLAY}
					</a>
					.
				</p>
			</section>

			<section className="sb-section">
				<div className="sb-wrap">
					<p className="sb-lead">
						Open a metro for the city, its neighborhoods, and the suburbs.
						Names are plain text.
					</p>
					<div className="sb-metro-cards">
						{metros.map((metro) => (
							<a key={metro.slug} href={`#${metro.slug}`}>
								<span className="sb-tag">{metro.tag}</span>
								<h2 style={{ fontSize: 22, margin: "0 0 6px" }}>{metro.name}</h2>
								<p className="sb-places" style={{ margin: 0 }}>
									{metro.cardLine}
								</p>
							</a>
						))}
					</div>
					<div className="sb-directory">
						{metros.map((metro) => (
							<details
								key={metro.slug}
								id={metro.slug}
								className="sb-metro"
								open={metro.slug === "chicagoland"}
							>
								<summary>
									<span>{metro.name}</span>
									<span className="sb-tag">{metro.tag}</span>
								</summary>
								<p className="sb-lead">
									{metro.sub}{" "}
									<Link className="sb-link" href={`/areas/${metro.slug}`}>
										{metro.name} page
									</Link>
								</p>
								<MetroPlaces slug={metro.slug} />
							</details>
						))}
					</div>
					<OpenMetroFromHash />
				</div>
			</section>

			<section className="sb-section">
				<div className="sb-wrap">
					<p className="sb-lead">
						Don&apos;t see your town? Call us. We manage buildings from 3 to 150
						units.
					</p>
				</div>
			</section>

			<section className="sb-cta">
				<div>
					<h2>Tell us the problem. Leave with a plan.</h2>
					<p>Free 30-minute call. No obligation. Or call {PHONE_DISPLAY}.</p>
				</div>
				<Link className="sb-btn sb-btn-primary" href={BOOK_URL}>
					{BOOK_CTA}
				</Link>
			</section>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
			/>
		</>
	);
};

export default AreasDirectory;
