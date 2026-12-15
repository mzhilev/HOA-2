import { BOOK_CTA, BOOK_URL, MASTER_SHEET_TODO } from "@/libs/siteCopy";
import Link from "next/link";

const tiers = [
	{
		name: "Free plan",
		desc: "A 30-minute call, a written plan and resources. You do it yourself.",
		price: "Free",
		period: "",
		free: true,
	},
	{
		name: "We set it up",
		desc: "We set up and automate your bills, payments and emails, and build your Master Sheet.",
		price: "$500",
		period: "one time",
		todo: MASTER_SHEET_TODO,
	},
	{
		name: "Monthly management",
		desc: "We monitor and run the monthly work. Add Communication if you want it.",
		price: "$250",
		period: "per month, from",
	},
];

const PricingPlanItems = () => {
	return (
		<>
			{tiers.map((tier) => (
				<div className="col-xl-4 col-md-6" key={tier.name}>
					<div className={`pricing-box${tier.free ? " active" : ""}`}>
						<div className="pricing-header">
							<h3 className="package-name">{tier.name}</h3>
							<div className="package-desc">
								<p>{tier.desc}</p>
								{tier.todo ? <p className="sb-todo">{tier.todo}</p> : null}
							</div>
							<div className="package-price">
								{tier.period ? (
									<span className="price-start">{tier.period}</span>
								) : null}
								<span className="price-number">{tier.price}</span>
							</div>
							<div className="pricing-btn">
								<Link className="text-btn" href={BOOK_URL}>
									<span className="btn-text">
										<span>{BOOK_CTA}</span>
									</span>
									<span className="btn-icon">
										<i className="tji-arrow-right-long"></i>
									</span>
								</Link>
							</div>
						</div>
					</div>
				</div>
			))}
			<div className="col-12">
				<p className="text-center" style={{ marginTop: 8 }}>
					Written, itemized quote. No add-on fees. No auto-renewal traps. The
					board makes every decision.
				</p>
			</div>
		</>
	);
};

export default PricingPlanItems;
