/**
 * Midwest service areas.
 * Place names are visible directory text, not doorway pages.
 * Northwest Indiana is omitted until Indiana requirements are confirmed.
 * State-statute notes marked [VERIFY] in the plan are not published.
 */

import { placesBySlug } from "./areaPlaces";

export { placesBySlug };

export const suburbPages = {
	Evanston: "/hoa-management-evanston",
	Skokie: "/hoa-management-skokie",
	Schaumburg: "/hoa-management-schaumburg",
	"Arlington Heights": "/hoa-management-arlington-heights",
	Palatine: "/hoa-management-palatine",
};

export const metros = [
	{
		slug: "chicagoland",
		name: "Chicagoland",
		menuLabel: "Chicagoland",
		tag: "In person",
		inPerson: true,
		title: "HOA & Condo Management in Chicagoland",
		description:
			"Condo and HOA management for Chicago and its suburbs. In-person service, free 30-minute review.",
		h1: "Chicagoland condo and HOA management, in person.",
		sub: "Tell us what's not working in a free 30-minute call. We'll make a plan, and we can run the monthly work. Based in the Chicago area, with visits to your building.",
		problem:
			"Small boards spend their evenings chasing dues, bills and records. Then a special assessment lands.",
		guide:
			"We're licensed in Illinois (firm license #291000102) and manage buildings from 3 to 150 units. Our focus is 3 to 50 units.",
		local:
			"We know Chicago's greystones, courtyard buildings and vintage walk-ups, and suburban townhome associations.",
		where: "In person across Chicago and the suburbs listed below.",
		cardLine: "In-person service for Chicago and the suburbs.",
		links: [
			{ label: "Chicago condo management", href: "/condo-management-chicago" },
			{
				label: "Association management in Chicago",
				href: "/association-management-chicago",
			},
			{ label: "Evanston", href: "/hoa-management-evanston" },
			{ label: "Skokie", href: "/hoa-management-skokie" },
			{ label: "Schaumburg", href: "/hoa-management-schaumburg" },
			{ label: "Arlington Heights", href: "/hoa-management-arlington-heights" },
			{ label: "Palatine", href: "/hoa-management-palatine" },
		],
	},
	{
		slug: "milwaukee",
		name: "Milwaukee",
		menuLabel: "Milwaukee",
		tag: "Remote",
		inPerson: false,
		title: "HOA & Condo Management in Milwaukee",
		description:
			"Remote condo and HOA management for Milwaukee and nearby suburbs. Free 30-minute review.",
		h1: "Milwaukee condo and HOA management, run remotely.",
		sub: "Free 30-minute call. We make the plan. We run collections, books and bill pay online, so your board isn't the help desk.",
		problem:
			"Self-managed boards in Milwaukee, Wauwatosa and the suburbs end up doing a second job.",
		guide:
			"Same system we use in Chicagoland: portal, autopay, monthly board report, reserve-first budgets (we target 15-20%+).",
		local:
			"Winters are hard on roofs, masonry and parking structures, so reserves matter.",
		where: "Remote management.",
		cardLine: "Collections, books and bill pay, run online.",
	},
	{
		slug: "detroit",
		name: "Detroit",
		menuLabel: "Detroit",
		tag: "Remote",
		inPerson: false,
		title: "HOA & Condo Management in Detroit",
		description:
			"Remote condo and HOA management for metro Detroit. Free 30-minute review. From $250 a month.",
		h1: "Detroit-area condo and HOA management, run remotely.",
		sub: "Free 30-minute call, a written plan, and we can run the monthly work for you.",
		problem:
			"Condo associations in Michigan need dues collected, bills paid and records kept, by volunteers.",
		guide:
			"Collections, books, calendar and treasury run on a routine. The board keeps every decision.",
		local: "Many metro-Detroit associations are small and self-managed.",
		where: "Remote management.",
		cardLine: "Dues, bills and records on a routine. The board decides.",
	},
	{
		slug: "grand-rapids",
		name: "Grand Rapids",
		menuLabel: "Grand Rapids",
		tag: "Remote",
		inPerson: false,
		title: "HOA & Condo Management in Grand Rapids",
		description:
			"Remote condo and HOA management for Grand Rapids, Holland and the lakeshore. Free 30-minute review.",
		h1: "Grand Rapids condo and HOA management, run remotely.",
		sub: "Free 30-minute call. A plan for your board. Monthly work handled if you want it.",
		problem:
			"Small associations in Grand Rapids, Holland and the lakeshore rely on one or two volunteers.",
		guide: "Same routine: dues, bills, books, calendar, owner questions.",
		local:
			"Lakeshore buildings face weather wear. Reserve planning is part of the plan.",
		where: "Remote management.",
		cardLine: "A plan for small associations. Monthly work if you want it.",
	},
	{
		slug: "quad-cities",
		name: "Quad Cities",
		menuLabel: "Quad Cities (Davenport)",
		tag: "Remote",
		inPerson: false,
		title: "HOA & Condo Management in the Quad Cities",
		description:
			"Condo and HOA management for Davenport, Bettendorf, Moline and Rock Island. Free 30-minute review.",
		h1: "Quad Cities condo and HOA management.",
		sub: "Davenport, Bettendorf, Moline, Rock Island. Free 30-minute call, a plan, and monthly management if you want it.",
		problem: "Boards on both sides of the river do the same chores by hand.",
		guide:
			"We're licensed in Illinois, which covers Moline, Rock Island and East Moline. For Davenport and Bettendorf (Iowa) we manage remotely.",
		local:
			"The Illinois side and the Iowa side use the same remote routine: dues, bills, books and a monthly board report.",
		where: "Remote management.",
		cardLine: "Davenport, Bettendorf, Moline and Rock Island.",
	},
	{
		slug: "st-louis",
		name: "St. Louis",
		menuLabel: "St. Louis",
		tag: "Remote",
		inPerson: false,
		title: "HOA & Condo Management in St. Louis",
		description:
			"Condo and HOA management for St. Louis, St. Louis County and Metro East. Free 30-minute review.",
		h1: "St. Louis condo and HOA management.",
		sub: "Free 30-minute call. We make the plan and can run the monthly work, for St. Louis, St. Louis County and Metro East.",
		problem:
			"Boards in the city, the county and across the river carry the same load.",
		guide:
			"We're licensed in Illinois, which covers Metro East (Belleville, Edwardsville, Collinsville). For Missouri associations we manage remotely.",
		local:
			"St. Louis has many older brick buildings that need reserve planning.",
		where: "Remote management.",
		cardLine: "St. Louis, St. Louis County and Metro East.",
	},
];

export function getMetro(slug) {
	return metros.find((metro) => metro.slug === slug) || null;
}

export function metroFaqs(metro) {
	const where = metro.inPerson
		? "Yes. In person across Chicagoland."
		: `Yes. We manage associations in the ${metro.name} area remotely.`;
	return [
		{
			q: `Do you manage associations in ${metro.name}?`,
			a: where,
		},
		{
			q: "Who answers when we call?",
			a: "A real person, always. Emails and issues are resolved within 24-48 hours.",
		},
		{
			q: "What does it cost?",
			a: "Free 30-minute review. $500 one time if we set it up. From $250 a month for monthly management.",
		},
	];
}
