import { BOOK_CTA, BOOK_URL } from "@/libs/siteCopy";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import FaqItem from "@/components/shared/faq/FaqItem";
import BootstrapWrapper from "@/components/shared/wrappers/BootstrapWrapper";
import Image from "next/image";
import Link from "next/link";

const defaultItems = [
		{
			title: "Is the 30-minute review really free?",
			desc: "Yes. You tell us the problem. You leave with a plan and resources.",
			initActive: true,
		},
		{
			title: "Can we just do it ourselves?",
			desc: "Yes. The plan is free. If you'd rather not, we can set it up for $500 one time.",
			initActive: false,
		},
		{
			title: "What does it cost?",
			desc: "Free plan. $500 one time to set up. Monthly management from $250 a month. Written quote first.",
			initActive: false,
		},
		{
			title: "Who answers when we call?",
			desc: "A real person, always. Emails and issues are resolved within 24-48 hours.",
			initActive: false,
		},
		{
			title: "Do we still make the decisions?",
			desc: "Yes. The board decides. We prepare and run.",
			initActive: false,
		},
		{
			title: "Where do you work?",
			desc: "In person across Chicagoland. Remote management across the Midwest. See all areas at hoa.help/areas.",
			initActive: false,
		},
	];

const Faq2 = ({ type = 1, items: customItems }) => {
	const items = customItems?.length ? customItems : defaultItems;
	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: items.map((item) => ({
			"@type": "Question",
			name: item.title,
			acceptedAnswer: {
				"@type": "Answer",
				text: item.desc,
			},
		})),
	};

	return (
		<section
			id="faq"
			className={`tj-faq-section section-gap  ${
				type === 3 || type === 4 ? "" : "tj-arrange-container-2"
			}`}
		>
			<div className="container">
				<div className="row justify-content-between">
					{type === 3 ? (
						<div className="col-lg-4">
							<div className="content-wrap">
								<div className="sec-heading">
									<span className="sub-title wow fadeInUp" data-wow-delay=".3s">
										<i className="tji-box"></i>FAQ
									</span>
									<h2 className="sec-title title-anim">
										Answers to <span>common questions.</span>
									</h2>
								</div>
								<p className="desc wow fadeInUp" data-wow-delay=".6s">
									Everything boards usually ask before the free call.
								</p>
								<div className="wow fadeInUp" data-wow-delay=".8s">
									<ButtonPrimary text={BOOK_CTA} url={BOOK_URL} />
								</div>
							</div>
						</div>
					) : (
						<div className="col-lg-6">
							<div
								className={`faq-img-area ${
									type === 3 ? "" : "tj-arrange-item-2"
								}`}
							>
								<div className="faq-img overflow-hidden">
									<Image
										src="/images/faq/hoa-faq-neenah.webp"
										alt="Questions HOA and condo boards ask before working with HOA.Help"
										width={585}
										height={629}
										sizes="(max-width: 991px) 100vw, 46vw"
									/>
									<h2 className={`title ${type === 4 ? "title-anim" : ""}`}>
										Answers to common questions.
									</h2>
								</div>
								<div className="box-area ">
									<div className="call-box">
										<h3 className="title">Book a free 30-minute HOA review?</h3>
										<span className="call-icon">
											<i className="tji-phone"></i>
										</span>
										<Link className="number" href="tel:+18477730026">
											<span>(847) 773-0026</span>
										</Link>
									</div>
								</div>
							</div>
						</div>
					)}

					<div className={`col-lg-${type === 3 ? "8" : "6"}`}>
						<BootstrapWrapper>
							<div
								className={`accordion tj-faq ${
									type === 2 || type === 4 ? "style-2" : ""
								} ${type === 3 || type === 4 ? "" : "tj-arrange-item-2"}`}
								id="faqOne"
							>
								{items?.length
									? items?.map((item, idx) => (
											<FaqItem key={idx} item={item} idx={idx} />
									  ))
									: ""}
							</div>
						</BootstrapWrapper>
					</div>
				</div>
			</div>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
			/>
		</section>
	);
};

export default Faq2;
