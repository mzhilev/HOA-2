import { BOOK_CTA, BOOK_URL, PHONE_DISPLAY, PHONE_TEL } from "@/libs/siteCopy";
import Image from "next/image";
import Link from "next/link";

const Cta = () => {
	return (
		<section className="tj-cta-section">
			<div className="container">
				<div className="row">
					<div className="col-12">
						<div className="cta-area">
							<div className="cta-content">
								<h2 className="title">
									Tell us the problem. Leave with a plan.
								</h2>
								<p>
									Free 30-minute call. No obligation. Or call{" "}
									<Link href={PHONE_TEL}>{PHONE_DISPLAY}</Link>.
								</p>
								<div className="cta-btn">
									<Link className="tj-primary-btn" href={BOOK_URL}>
										<span className="btn-text">
											<span>{BOOK_CTA}</span>
										</span>
										<span className="btn-icon">
											<i className="tji-arrow-right-long"></i>
										</span>
									</Link>
								</div>
							</div>
							<div className="cta-img">
								<Image
									src="/images/cta/hoa-chicago.webp"
									alt="Chicago skyline, home base for HOA.Help"
									width={1314}
									height={676}
									sizes="(max-width: 767px) 100vw, 600px"
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Cta;
