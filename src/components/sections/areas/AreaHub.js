import MetroPlaces from "@/components/sections/areas/MetroPlaces";
import { metroFaqs } from "@/libs/areas";
import {
	BOOK_CTA,
	BOOK_URL,
	COVERAGE,
	PHONE_DISPLAY,
	PHONE_TEL,
	RESPONSE_PROMISE,
} from "@/libs/siteCopy";
import Link from "next/link";

const remoteLine =
	"We run collections, books, bill pay, the calendar and owner communication remotely, with the owner portal at app.hoa.help. We coordinate your local vendors, or help you bid new ones.";

const AreaHub = ({ metro }) => {
	const faqs = metroFaqs(metro);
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
				name: "Areas",
				item: "https://www.hoa.help/areas",
			},
			{
				"@type": "ListItem",
				position: 3,
				name: metro.name,
				item: `https://www.hoa.help/areas/${metro.slug}`,
			},
		],
	};

	return (
		<>
			<section className="sb-band">
				<p className="sb-micro" style={{ marginBottom: 10 }}>
					<Link href="/" style={{ color: "#fff", textDecoration: "underline" }}>
						Home
					</Link>
					{" / "}
					<Link href="/areas" style={{ color: "#fff", textDecoration: "underline" }}>
						Areas
					</Link>
					{" / "}
					{metro.name}
				</p>
				<span className="sb-tag">{metro.tag}</span>
				<h1>{metro.h1}</h1>
				<p>{metro.sub}</p>
				<Link className="sb-btn sb-btn-primary" href={BOOK_URL}>
					{BOOK_CTA}
				</Link>
			</section>

			<section className="sb-section">
				<div className="sb-wrap">
					<h2>The problem</h2>
					<p className="sb-lead">{metro.problem}</p>
					<h2>How we help</h2>
					<p className="sb-lead">{metro.guide}</p>
					<p className="sb-lead">{metro.local}</p>
					{metro.inPerson ? null : <p className="sb-lead">{remoteLine}</p>}
					<ol className="sb-steps">
						<li className="sb-step sb-step-free">
							<div className="sb-num">1</div>
							<p>
								<strong>Free 30-minute call.</strong> Tell us the problem.
							</p>
						</li>
						<li className="sb-step">
							<div className="sb-num">2</div>
							<p>
								<strong>Your plan.</strong> Do it yourself, or we set it up for
								$500 one time.
							</p>
						</li>
						<li className="sb-step">
							<div className="sb-num">3</div>
							<p>
								<strong>Monthly management</strong> from $250 a month.
							</p>
						</li>
					</ol>
					<p className="sb-lead" style={{ marginTop: 16 }}>
						{RESPONSE_PROMISE}
					</p>
				</div>
			</section>

			<section className="sb-section">
				<div className="sb-wrap">
					<h2>Where we work</h2>
					<p className="sb-lead">
						{metro.where} {COVERAGE}
					</p>
					<p className="sb-lead">
						<Link className="sb-link" href={`/areas#${metro.slug}`}>
							This list on the areas directory
						</Link>
					</p>
					{metro.links?.length ? (
						<p className="sb-lead">
							Chicagoland pages:{" "}
							{metro.links.map((link, index) => (
								<span key={link.href}>
									{index > 0 ? " · " : ""}
									<Link className="sb-link" href={link.href}>
										{link.label}
									</Link>
								</span>
							))}
						</p>
					) : null}
					<MetroPlaces slug={metro.slug} />
					<p className="sb-lead">
						Don&apos;t see your town? Call{" "}
						<a className="sb-link" href={PHONE_TEL}>
							{PHONE_DISPLAY}
						</a>
						. We manage buildings from 3 to 150 units.
					</p>
				</div>
			</section>

			<section className="sb-section">
				<div className="sb-wrap">
					<h2>Quick answers</h2>
					<div className="sb-faq">
						{faqs.map((item) => (
							<article key={item.q}>
								<h3>{item.q}</h3>
								<p>{item.a}</p>
							</article>
						))}
					</div>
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

export default AreaHub;
