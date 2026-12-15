import PlaceNames from "@/components/sections/areas/PlaceNames";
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
					<div className="sb-metro-cards">
						{metros.map((metro) => (
							<Link key={metro.slug} href={`/areas/${metro.slug}`}>
								<span className="sb-tag">{metro.tag}</span>
								<h2 style={{ fontSize: 22, margin: "0 0 6px" }}>{metro.name}</h2>
								<p className="sb-places" style={{ margin: 0 }}>
									{metro.cardLine}
								</p>
							</Link>
						))}
					</div>
				</div>
			</section>

			{metros.map((metro) => (
				<section className="sb-section" key={metro.slug} id={metro.slug}>
					<div className="sb-wrap">
						<h2>
							<Link className="sb-link" href={`/areas/${metro.slug}`}>
								{metro.name}
							</Link>
						</h2>
						<p className="sb-lead">
							{metro.sub} {metro.where}
						</p>
						{metro.groups.map((group) => (
							<div className="sb-group" key={group.title}>
								<h3>{group.title}</h3>
								<PlaceNames places={group.places} />
							</div>
						))}
					</div>
				</section>
			))}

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
