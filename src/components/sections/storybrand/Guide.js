import { BOOK_CTA, BOOK_URL, LICENSE_LINE, SIZE_LINE } from "@/libs/siteCopy";
import Image from "next/image";
import Link from "next/link";

const photos = [
	["/images/buildings/northpointe-ohare.webp", "Northpointe O'Hare"],
	["/images/buildings/neenah-manor-v3.webp", "Neenah Manor"],
	["/images/buildings/kristina-courtyards-v2.webp", "Kristina Courtyards"],
	["/images/buildings/east-end-ventures.webp", "East End"],
];

const Guide = () => {
	return (
		<section className="sb-section" aria-labelledby="guide-title">
			<div className="sb-wrap">
				<h2 id="guide-title">We make the routine boring, so you don&apos;t have to.</h2>
				<p className="sb-lead">
					{SIZE_LINE} We&apos;re licensed in Illinois, and the board always
					makes the decisions.
				</p>
				<p className="sb-license">{LICENSE_LINE}</p>
				<ul className="sb-thumbs" style={{ marginTop: 16, maxWidth: 640 }}>
					{photos.map(([src, name]) => (
						<li key={src}>
							<figure>
								<Image
									src={src}
									alt=""
									width={640}
									height={480}
									sizes="140px"
								/>
								<figcaption>{name}</figcaption>
							</figure>
						</li>
					))}
				</ul>
				<div className="sb-actions" style={{ marginTop: 18 }}>
					<Link className="sb-btn sb-btn-primary" href={BOOK_URL}>
						{BOOK_CTA}
					</Link>
				</div>
			</div>
		</section>
	);
};

export default Guide;
