"use client";
import PricingPlanItems from "@/components/shared/pricing-plan/PricingPlanItems";

const PricingPlan = ({ type = 1 }) => {
	return (
		<section
			id="pricing"
			className={`${
				type === 2 || type === 3 ? "tj-pricing-section-2" : "tj-pricing-section"
			} ${type === 3 ? "section-top-gap" : "section-gap"} `}
		>
			<div className="container">
				<div className="row">
					<div className="col-12">
						<div
							className={`sec-heading text-center ${
								type === 2 || type === 3 ? "" : "style-2"
							}`}
						>
							<span className="sub-title wow fadeInUp" data-wow-delay=".3s">
								{type === 2 || type === 3 ? <i className="tji-box"></i> : ""}{" "}
								Pricing
							</span>
							<h2
								className={`sec-title ${
									type === 2 || type === 3 ? "title-anim" : "text-anim"
								}`}
							>
								Three ways to work with us.
							</h2>
							<p className="desc" style={{ marginTop: 10 }}>
								Free plan, a one-time setup, or monthly management. The quote
								is in writing before anything starts.
							</p>
						</div>
					</div>
				</div>
				<div className="row row-gap-4">
					<PricingPlanItems />
				</div>
			</div>
		</section>
	);
};

export default PricingPlan;
