import {
	BOOK_CTA,
	BOOK_URL,
	LICENSE_LINE,
	MASTER_SHEET_LINE,
	PHONE_DISPLAY,
	PHONE_TEL,
} from "@/libs/siteCopy";
import Image from "next/image";
import Link from "next/link";

const thumbs = [
	{
		src: "/images/buildings/northpointe-ohare.webp",
		alt: "Northpointe O'Hare",
		caption: "Northpointe O'Hare",
	},
	{
		src: "/images/buildings/neenah-manor-v3.webp",
		alt: "Neenah Manor",
		caption: "Neenah Manor",
	},
	{
		src: "/images/buildings/kristina-courtyards-v2.webp",
		alt: "Kristina Courtyards",
		caption: "Kristina Courtyards",
	},
	{
		src: "/images/buildings/east-end-ventures.webp",
		alt: "East End",
		caption: "East End",
	},
];

const Hero = () => {
	return (
		<>
			<section className="sb-hero" aria-label="How HOA.Help helps">
				<div className="sb-hero-copy">
					<span className="sb-eyebrow">
						Free help for self-managed condo &amp; HOA boards · Chicagoland
						and the Midwest
					</span>
					<h1>
						Make your assessments predictable, <span>not special.</span>
					</h1>
					<p className="sb-sub">
						Tell us what&apos;s not working in a free 30-minute call. We&apos;ll
						make a plan and share the resources, so your HOA runs smoothly{" "}
						<strong>without you micromanaging it.</strong> Do it yourself, have
						us set it up, or hand us the monthly work.
					</p>
					<div className="sb-actions">
						<Link className="sb-btn sb-btn-primary" href={BOOK_URL}>
							{BOOK_CTA} →
						</Link>
						<a className="sb-btn sb-btn-ghost" href="#ways">
							See the 3 ways we help
						</a>
					</div>
					<p className="sb-micro">
						No cost, no obligation. Or call{" "}
						<a href={PHONE_TEL}>{PHONE_DISPLAY}</a>. A real person always
						answers.
					</p>
					<ul className="sb-chips">
						<li>Collections &amp; processes organized</li>
						<li>Reserve-first budgets</li>
						<li>Written, itemized quote</li>
					</ul>
				</div>
				<aside className="sb-panel" id="ways">
					<div>
						<p className="sb-kicker">
							Effortless management. Effective communication.
						</p>
						<h2>Three ways we help. You pick.</h2>
					</div>
					<div className="sb-tier sb-tier-free">
						<div className="sb-tier-num">1</div>
						<div>
							<strong>Free plan</strong>
							<p>30-min call, your plan and our resources. Do it yourself.</p>
						</div>
						<div className="sb-price">Free</div>
					</div>
					<div className="sb-tier">
						<div className="sb-tier-num">2</div>
						<div>
							<strong>We set it up for you</strong>
							<p>
								We set up and automate your bills, payments and emails, and
								build your Master Sheet. {MASTER_SHEET_LINE}
							</p>
						</div>
						<div className="sb-price">
							$500
							<small>one time</small>
						</div>
					</div>
					<div className="sb-tier">
						<div className="sb-tier-num">3</div>
						<div>
							<strong>Monthly management</strong>
							<p>
								We run the monthly work. Add owner communication if you want
								it.
							</p>
						</div>
						<div className="sb-price">
							from $250
							<small>per month</small>
						</div>
					</div>
					<p className="sb-proof-label">
						Buildings we manage: <strong>3 to 150 units</strong>, focused on
						3-50.
					</p>
					<ul className="sb-thumbs">
						{thumbs.map((thumb) => (
							<li key={thumb.src}>
								<figure>
									<Image
										src={thumb.src}
										alt=""
										width={640}
										height={480}
										sizes="140px"
									/>
									<figcaption>{thumb.caption}</figcaption>
								</figure>
							</li>
						))}
					</ul>
				</aside>
			</section>
			<section className="sb-strip" aria-label="Why boards choose HOA.Help">
				<div>
					<strong>Licensed in Illinois</strong>
					{LICENSE_LINE}
				</div>
				<div>
					<strong>A real person answers</strong>
					Call {PHONE_DISPLAY}. Emails and issues resolved in 24-48 hours
				</div>
				<div>
					<strong>3 to 150 units</strong>
					We focus on small associations: 3 to 50 units
				</div>
				<div>
					<strong>Reserve-first</strong>
					Budgets target 15-20%+ yearly reserve contributions
				</div>
				<div>
					<strong>Quote in writing</strong>
					Itemized, no add-on fees, no auto-renewal traps
				</div>
			</section>
		</>
	);
};

export default Hero;
