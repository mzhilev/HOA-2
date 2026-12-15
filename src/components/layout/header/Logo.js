"use client";

import Image from "next/image";
import Link from "next/link";
const Logo = ({ headerType, isStickyHeader }) => {
	return (
		<div className="site_logo">
			<Link className="logo" href="/">
				<Image
					src="/images/logos/hoa-help-logo.webp"
					alt="HOA.Help"
					width={560}
					height={294}
					sizes="120px"
					priority
				/>
			</Link>
		</div>
	);
};

export default Logo;
