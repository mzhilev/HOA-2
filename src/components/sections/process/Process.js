import { BOOK_CTA, BOOK_URL } from "@/libs/siteCopy";
import Link from "next/link";

const steps = [
	{
		title: "Free 30-minute call.",
		text: "Tell us the problem.",
	},
	{
		title: "Get your plan.",
		text: "We share the resources. Do it yourself, or we set it up for $500 one time.",
	},
	{
		title: "Want it run for you?",
		text: "Monthly management starts at $250 a month.",
	},
];

const Process = () => {
	return (
		<section id="how" className="sb-section">
			<div className="sb-wrap">
				<h2>Three steps. The first one is free.</h2>
				<ol className="sb-steps">
					{steps.map((step, index) => (
						<li
							className={`sb-step${index === 0 ? " sb-step-free" : ""}`}
							key={step.title}
						>
							<div className="sb-num">{index + 1}</div>
							<p>
								<strong>{step.title}</strong> {step.text}
							</p>
						</li>
					))}
				</ol>
				<div className="sb-actions" style={{ marginTop: 18 }}>
					<Link className="sb-btn sb-btn-primary" href={BOOK_URL}>
						{BOOK_CTA}
					</Link>
				</div>
			</div>
		</section>
	);
};

export default Process;
