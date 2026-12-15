import Footer from "@/components/layout/footer/Footer";
import Header from "@/components/layout/header/Header";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";

const SiteFrame = ({ children }) => {
	return (
		<div>
			<Header />
			<Header isStickyHeader={true} />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>{children ? <HeaderSpace /> : null}{children}</main>
					<Footer />
				</div>
			</div>
			<ClientWrapper />
		</div>
	);
};

export default SiteFrame;
