import FooterGroups from "@/components/layout/footer/FooterGroups";
import {
	ADDRESS_TODO,
	BOOK_CTA,
	BOOK_URL,
	LICENSE_LINE,
	OFFICE_ADDRESS,
	RESPONSE_PROMISE,
} from "@/libs/siteCopy";
import Image from "next/image";
import Link from "next/link";

const groups = [
	{
		title: "Services",
		links: [
			{ label: "Condo Management in Chicago", href: "/condo-management-chicago" },
			{
				label: "Association Management in Chicago",
				href: "/association-management-chicago",
			},
			{ label: "HOA Accounting Services", href: "/services/hoa-accounting" },
			{
				label: "Self-Managed HOA Support",
				href: "/services/self-managed-hoa-support",
			},
			{
				label: "How to Switch Managers",
				href: "/how-to-switch-hoa-management-chicago",
			},
		],
	},
	{
		title: "Areas",
		links: [
			{ label: "Chicagoland", href: "/areas/chicagoland" },
			{ label: "Milwaukee", href: "/areas/milwaukee" },
			{ label: "Detroit", href: "/areas/detroit" },
			{ label: "Grand Rapids", href: "/areas/grand-rapids" },
			{ label: "Quad Cities", href: "/areas/quad-cities" },
			{ label: "St. Louis", href: "/areas/st-louis" },
			{ label: "All areas we serve", href: "/areas" },
		],
	},
	{
		title: "Company",
		links: [
			{ label: "About HOA.Help", href: "/about" },
			{ label: "How it works", href: "/how-it-works" },
			{ label: "Pricing", href: "/#pricing" },
			{ label: "HOA Management Cost in Chicago", href: "/hoa-management-cost-chicago" },
			{ label: "HOA Management Guide", href: "/hoa-management-guide-chicago" },
			{ label: "Contact", href: "/contact" },
			{ label: "FAQ", href: "/#faq" },
			{ label: "Privacy Policy", href: "/privacy" },
			{ label: "Terms & Conditions", href: "/terms" },
			{ label: "Accessibility", href: "/accessibility" },
		],
	},
];

const Footer = () => {
	return (
		<footer className="tj-footer-section footer-1 section-gap-x">
			<div className="footer-main-area">
				<div className="container">
					<div className="row row-gap-4">
						{/* Brand + NAP + review */}
						<div className="col-xl-4 col-lg-5 col-md-7">
							<div className="footer-widget wow fadeInUp" data-wow-delay=".1s">
								<div className="footer-logo">
									<Link href="/">
										<Image
											src="/images/logos/hoa-help-logo.webp"
											alt="HOA.Help"
											width={560}
											height={294}
											sizes="140px"
										/>
									</Link>
								</div>
								<div className="footer-text">
									<p>
										Plain-English management for Illinois condo and HOA boards.
										Predictable, not special.
									</p>
									<p className="footer-license">{LICENSE_LINE}</p>
								</div>
								<ul className="footer-nap">
									<li>
										<span className="icon">
											<i className="tji-location"></i>
										</span>
										<span>
											{OFFICE_ADDRESS}
											<span className="sb-todo">{ADDRESS_TODO}</span>
										</span>
									</li>
									<li>
										<span className="icon">
											<i className="tji-phone-2"></i>
										</span>
										<Link href="tel:+18477730026">(847) 773-0026</Link>
									</li>
									<li>
										<span className="icon">
											<i className="tji-envelop-2"></i>
										</span>
										<Link href="mailto:hello@hoa.help">hello@hoa.help</Link>
									</li>
									<li>
										<span className="icon">
											<i className="tji-clock"></i>
										</span>
										<span>{RESPONSE_PROMISE}</span>
									</li>
								</ul>
								<div className="footer-review">
									<Link
										href="https://g.page/r/CYdU1Z2O3AVaEBM/review"
										target="_blank"
										rel="noopener noreferrer"
										className="footer-review-link"
									>
										Leave a Google review
									</Link>
									<Link
										href="https://app.hoa.help"
										target="_blank"
										rel="noopener noreferrer"
										className="footer-portal-link"
									>
										Owner portal log in
									</Link>
								</div>
							</div>
						</div>

						{/* Link groups */}
						<div className="col-xl-3 col-lg-2 col-md-5 footer-groups-col">
							<FooterGroups groups={[groups[0]]} />
						</div>
						<div className="col-xl-2 col-lg-2 col-md-6 footer-groups-col">
							<FooterGroups groups={[groups[1]]} />
						</div>
						<div className="col-xl-3 col-lg-3 col-md-6 footer-groups-col">
							<FooterGroups groups={[groups[2]]} />
						</div>
					</div>

					{/* CTA strip */}
					<div className="row">
						<div className="col-12">
							<div className="footer-cta-strip wow fadeInUp" data-wow-delay=".3s">
								<div className="footer-cta-copy">
									<h3 className="title">Tell us the problem. Leave with a plan.</h3>
									<p>{RESPONSE_PROMISE}</p>
								</div>
								<div className="footer-cta-actions">
									<Link className="tj-primary-btn" href={BOOK_URL}>
										<span className="btn-text">
											<span>{BOOK_CTA}</span>
										</span>
										<span className="btn-icon">
											<i className="tji-arrow-right-long"></i>
										</span>
									</Link>
									<Link href="tel:+18477730026" className="footer-cta-phone">
										<i className="tji-phone-2"></i> (847) 773-0026
									</Link>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className="tj-copyright-area">
				<div className="container">
					<div className="row">
						<div className="col-12">
							<div className="copyright-content-area">
								<p className="footer-areas-line">
									Areas we serve:{" "}
									<Link href="/areas/chicagoland">Chicagoland</Link>
									{" · "}
									<Link href="/areas/milwaukee">Milwaukee</Link>
									{" · "}
									<Link href="/areas/detroit">Detroit</Link>
									{" · "}
									<Link href="/areas/grand-rapids">Grand Rapids</Link>
									{" · "}
									<Link href="/areas/quad-cities">Quad Cities</Link>
									{" · "}
									<Link href="/areas/st-louis">St. Louis</Link>
								</p>
								<div className="copyright-text">
									<p>
										&copy; {new Date().getFullYear()} MKZ Management LLC,
										doing business as HOA.Help. All rights reserved.
									</p>
								</div>
								<div className="copyright-links">
									<Link href="/privacy">Privacy</Link>
									<span className="sep">·</span>
									<Link href="/terms">Terms</Link>
									<span className="sep">·</span>
									<Link href="/cookies">Cookies</Link>
									<span className="sep">·</span>
									<Link href="/do-not-sell">Do Not Sell</Link>
									<span className="sep">·</span>
									<Link href="/accessibility">Accessibility</Link>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
