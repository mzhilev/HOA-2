import {
	BOOK_CTA,
	BOOK_URL,
	COMMUNICATION_PRICE_TODO,
	PHONE_DISPLAY,
	PHONE_TEL,
} from "@/libs/siteCopy";
import Link from "next/link";

const steps = [
	["Free call.", "Tell us the problem.", true],
	["Review.", "We read your documents, budget and bank statements.", false],
	["Plan and quote.", "You approve both in writing.", false],
	["Set up.", "Owner list, portal and payment options.", false],
	["Board training.", "Welcome packets go to owners.", false],
	["Go live.", "Collections, bills and reports run. 30-day check-in.", false],
];

const modules = [
	{
		tag: "Module 1",
		title: "Collections, books and reports",
		problem: "Chasing dues. Books in a shoebox. Financials nobody can read.",
		automate:
			"Assessment billing, reminders, payment posting, owner balances, a monthly board report, reserve tracking.",
	},
	{
		tag: "Module 2",
		title: "Calendar and updates",
		problem:
			"Insurance renewals, inspections and meetings slip. Owners hear nothing.",
		automate:
			"One shared calendar with reminders for renewals, inspections, budget season, meetings and owner updates.",
	},
	{
		tag: "Module 3",
		title: "Treasury and bill pay",
		problem: "Bills paid late. Nobody sure who signs. Reserves not tracked.",
		automate:
			"Bills entered and queued, the board approves, recurring bills on autopay, bank reconciled, reserve transfers tracked. Nothing is paid without approval.",
	},
];

const faqs = [
	[
		"Is the 30-minute review really free?",
		"Yes. You tell us the problem. You leave with a plan and resources.",
	],
	[
		"What does a director do each month?",
		"A few minutes: read one report and approve the bills.",
	],
	["Can we just do it ourselves?", "Yes. The plan and resources are free."],
	[
		"What does it cost?",
		"Free plan. $500 one time if we set it up. From $250 a month for monthly management. Written quote first.",
	],
	[
		"Who answers when we call?",
		"A real person, always. Emails and issues are resolved within 24-48 hours.",
	],
];

const HowItWorks = () => {
	const schema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqs.map(([q, a]) => ({
			"@type": "Question",
			name: q,
			acceptedAnswer: { "@type": "Answer", text: a },
		})),
	};

	return (
		<>
			<section className="sb-band">
				<span className="sb-eyebrow">How it works</span>
				<h1>
					Get set up once. Then your HOA <span>runs on a routine.</span>
				</h1>
				<p>
					Start with a free 30-minute call. We turn your problem into a plan.
					Then you pick: do it yourself, have us set it up, or let us handle
					the monthly work.
				</p>
				<Link className="sb-btn sb-btn-primary" href={BOOK_URL}>
					{BOOK_CTA} →
				</Link>
			</section>

			<section className="sb-section">
				<div className="sb-wrap">
					<h2>Enrollment: six steps to a set-up association</h2>
					<p className="sb-lead">
						Most associations are live in about two weeks.
					</p>
					<ol className="sb-steps sb-steps-6">
						{steps.map(([title, text, free], index) => (
							<li
								className={`sb-step${free ? " sb-step-free" : ""}`}
								key={title}
							>
								<div className="sb-num">{index + 1}</div>
								<p>
									<strong>{title}</strong> {text}
								</p>
							</li>
						))}
					</ol>
				</div>
			</section>

			<section className="sb-section">
				<div className="sb-wrap">
					<h2>Three modules. A director runs them in minutes, or we do it.</h2>
					<p className="sb-lead">
						Pick any module. Do it yourself with our plan (free), or we set it
						up: $500 one time for all three.
					</p>
					<div className="sb-grid-3">
						{modules.map((mod) => (
							<article className="sb-mod" key={mod.tag}>
								<p className="sb-kicker">{mod.tag}</p>
								<h3>{mod.title}</h3>
								<dl>
									<dt>The problem</dt>
									<dd>{mod.problem}</dd>
									<dt>What we automate</dt>
									<dd>{mod.automate}</dd>
									<dt>Director time</dt>
									<dd>
										Minutes, not hours. A few minutes to review and approve.
									</dd>
									<dt>Free (DIY) or fee</dt>
									<dd>
										Free with our plan, or we set it up: $500 one time for all
										three modules.
									</dd>
								</dl>
							</article>
						))}
					</div>
					<p className="sb-lead" style={{ marginTop: 16 }}>
						Owners pay through the owner portal at app.hoa.help: balance,
						autopay, documents, requests.
					</p>
				</div>
			</section>

			<section className="sb-section">
				<div className="sb-wrap sb-grid-2">
					<article className="sb-card">
						<p className="sb-kicker">Add-on</p>
						<h3>Communication</h3>
						<p>
							All the emails, calls and texts. Owner questions, maintenance
							requests and issue resolution, handled and tracked. A real person
							always answers the phone. Emails and issues are resolved within
							24-48 hours.
						</p>
						<p className="sb-todo">{COMMUNICATION_PRICE_TODO}</p>
					</article>
					<article className="sb-card sb-card-dark">
						<p className="sb-kicker">Ongoing</p>
						<h3>Ongoing management</h3>
						<p>
							We check the books, collections, bills and calendar every month
							and send the board a report. You make the decisions.
						</p>
						<p>
							<strong>From $250 per month.</strong>
						</p>
						<p>Add Communication any time.</p>
					</article>
				</div>
			</section>

			<section className="sb-section">
				<div className="sb-wrap">
					<h2>Quick answers</h2>
					<div className="sb-faq">
						{faqs.map(([q, a]) => (
							<article key={q}>
								<h3>{q}</h3>
								<p>{a}</p>
							</article>
						))}
					</div>
				</div>
			</section>

			<section className="sb-cta">
				<div>
					<h2>Tell us the problem. Leave with a plan.</h2>
					<p>
						Free 30-minute call. No obligation. Or call{" "}
						<a href={PHONE_TEL} style={{ color: "#fff", textDecoration: "underline" }}>
							{PHONE_DISPLAY}
						</a>
						.
					</p>
				</div>
				<Link className="sb-btn sb-btn-primary" href={BOOK_URL}>
					{BOOK_CTA} →
				</Link>
			</section>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
			/>
		</>
	);
};

export default HowItWorks;
