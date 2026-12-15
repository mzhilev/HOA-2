import { suburbPages } from "@/libs/areas";
import Link from "next/link";

const PlaceNames = ({ places }) => {
	return (
		<p className="sb-places">
			{places.map((name, index) => {
				const href = suburbPages[name];
				return (
					<span key={name}>
						{index > 0 ? ", " : ""}
						{href ? <Link href={href}>{name}</Link> : name}
					</span>
				);
			})}
		</p>
	);
};

export default PlaceNames;
