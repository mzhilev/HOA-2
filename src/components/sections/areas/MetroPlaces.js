import PlaceNames from "@/components/sections/areas/PlaceNames";
import { placesBySlug } from "@/libs/areaPlaces";

const MetroPlaces = ({ slug }) => {
	const places = placesBySlug[slug];
	if (!places) return null;

	return (
		<div className="sb-place-tree">
			<h3>City</h3>
			<p className="sb-places">{places.city}</p>
			<h3>Neighborhoods</h3>
			{places.neighborhoods.map((group) => (
				<div className="sb-group" key={group.title}>
					<h4>{group.title}</h4>
					{group.note ? <p className="sb-note">{group.note}</p> : null}
					<PlaceNames places={group.places} />
				</div>
			))}
			<h3>Suburbs</h3>
			{places.suburbs.map((group) => (
				<div className="sb-group" key={group.title}>
					<h4>{group.title}</h4>
					<PlaceNames places={group.places} />
				</div>
			))}
		</div>
	);
};

export default MetroPlaces;
