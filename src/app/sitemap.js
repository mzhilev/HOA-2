const base = "https://www.hoa.help";
const updated = new Date("2026-12-15T12:00:00.000Z");

const pages = [
	["", "weekly", 1],
	["/how-it-works", "monthly", 0.8],
	["/areas", "monthly", 0.8],
	["/areas/chicagoland", "monthly", 0.8],
	["/areas/milwaukee", "monthly", 0.6],
	["/areas/detroit", "monthly", 0.6],
	["/areas/grand-rapids", "monthly", 0.6],
	["/areas/quad-cities", "monthly", 0.6],
	["/areas/st-louis", "monthly", 0.6],
	["/condo-management-chicago", "monthly", 0.9],
	["/association-management-chicago", "monthly", 0.9],
	["/hoa-management-evanston", "monthly", 0.8],
	["/hoa-management-skokie", "monthly", 0.8],
	["/hoa-management-schaumburg", "monthly", 0.8],
	["/hoa-management-arlington-heights", "monthly", 0.8],
	["/hoa-management-palatine", "monthly", 0.8],
	["/services/hoa-accounting", "monthly", 0.7],
	["/services/self-managed-hoa-support", "monthly", 0.7],
	["/hoa-management-cost-chicago", "monthly", 0.8],
	["/hoa-management-guide-chicago", "monthly", 0.8],
	["/how-to-switch-hoa-management-chicago", "monthly", 0.8],
	["/special-assessments-hoa-illinois", "monthly", 0.7],
	["/hoa-reserve-study-illinois", "monthly", 0.7],
	["/contact", "monthly", 0.6],
	["/about", "monthly", 0.7],
	["/terms", "yearly", 0.3],
	["/cookies", "yearly", 0.3],
	["/accessibility", "yearly", 0.3],
	["/do-not-sell", "yearly", 0.3],
	["/privacy", "yearly", 0.3],
];

export default function sitemap() {
	return pages.map(([path, changeFrequency, priority]) => ({
		url: `${base}${path}`,
		lastModified: updated,
		changeFrequency,
		priority,
	}));
}
