import { ADDRESS_TODO, COVERAGE, OFFICE_ADDRESS } from "@/libs/siteCopy";
import Link from "next/link";

const WhereWeWork = () => {
	return (
		<section className="sb-section">
			<div className="sb-wrap">
				<h2>Serving the Midwest.</h2>
				<p className="sb-lead">{COVERAGE}</p>
				<div className="sb-grid-2">
					<article className="sb-card">
						<h3>In person in Chicagoland</h3>
						<p>
							Chicago and the suburbs, including Evanston, Skokie, Schaumburg,
							Arlington Heights and Palatine.{" "}
							<Link className="sb-link" href="/areas/chicagoland">
								See Chicagoland
							</Link>
							.
						</p>
					</article>
					<article className="sb-card">
						<h3>Remote across the Midwest</h3>
						<p>
							Milwaukee, Detroit, Grand Rapids, the Quad Cities and St. Louis.{" "}
							<Link className="sb-link" href="/areas">
								All areas we serve
							</Link>
							.
						</p>
					</article>
				</div>
				<p className="sb-lead" style={{ marginTop: 16 }}>
					Office: {OFFICE_ADDRESS}
				</p>
				<p className="sb-todo">{ADDRESS_TODO}</p>
			</div>
		</section>
	);
};

export default WhereWeWork;
