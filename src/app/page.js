import Footer from "@/components/layout/footer/Footer";
import Header from "@/components/layout/header/Header";
import Cta from "@/components/sections/cta/Cta";
import Faq2 from "@/components/sections/faq/Faq2";
import Hero from "@/components/sections/hero/Hero";
import PricingPlan from "@/components/sections/pricing-plan/PricingPlan";
import Process from "@/components/sections/process/Process";
import BuildingsWeManage from "@/components/sections/others/BuildingsWeManage";
import WhereWeWork from "@/components/sections/others/WhereWeWork";
import Guide from "@/components/sections/storybrand/Guide";
import Modules from "@/components/sections/storybrand/Modules";
import Problem from "@/components/sections/storybrand/Problem";
import Stakes from "@/components/sections/storybrand/Stakes";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";

export default function Home() {
	return (
		<div>
			<Header />
			<Header isStickyHeader={true} />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main className="sb-home">
						<HeaderSpace />
						<Hero />
						<Problem />
						<Guide />
						<Process />
						<Modules />
						<PricingPlan />
						<Stakes />
						<BuildingsWeManage />
						<Faq2 type={1} />
						<WhereWeWork />
						<Cta />
					</main>
					<Footer />
				</div>
			</div>

			<ClientWrapper />
		</div>
	);
}
