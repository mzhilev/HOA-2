import { COMMUNICATION_PRICE_TODO } from "@/libs/siteCopy";
import Link from "next/link";

const cards = [
	{
		title: "Collections, books and reports",
		text: "Dues billed and followed up. Books kept. A monthly report the board can read.",
	},
	{
		title: "Calendar and updates",
		text: "Renewals, inspections and meetings on one calendar, with reminders and owner updates.",
	},
	{
		title: "Treasury and bill pay",
		text: "Bills queued, board approves, recurring bills on autopay. Nothing is paid without approval.",
	},
];

const Modules = () => {
	return (
		<section className="sb-section" aria-labelledby="modules-title">
			<div className="sb-wrap">
				<h2 id="modules-title">
					Effortless management. Effective communication.
				</h2>
				<p className="sb-lead">
					Three modules run your HOA. A director can run them in minutes, or we
					do it.
				</p>
				<div className="sb-grid-3">
					{cards.map((card) => (
						<article className="sb-card" key={card.title}>
							<h3>{card.title}</h3>
							<p>{card.text}</p>
						</article>
					))}
				</div>
				<div className="sb-card" style={{ marginTop: 12 }}>
					<p className="sb-kicker">Add-on</p>
					<h3>Communication</h3>
					<p>
						All emails, calls and issue resolution, handled for you.
					</p>
					<p className="sb-todo">{COMMUNICATION_PRICE_TODO}</p>
				</div>
				<p style={{ marginTop: 16 }}>
					<Link className="sb-link" href="/how-it-works">
						See how it works
					</Link>
				</p>
			</div>
		</section>
	);
};

export default Modules;
