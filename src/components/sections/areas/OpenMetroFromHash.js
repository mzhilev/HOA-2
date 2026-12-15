"use client";

import { useEffect } from "react";

/** Open the metro <details> when a hub page links to /areas#slug. */
const OpenMetroFromHash = () => {
	useEffect(() => {
		const open = () => {
			const id = window.location.hash.replace("#", "");
			if (!id) return;
			const el = document.getElementById(id);
			if (el instanceof HTMLDetailsElement) el.open = true;
		};
		open();
		window.addEventListener("hashchange", open);
		return () => window.removeEventListener("hashchange", open);
	}, []);
	return null;
};

export default OpenMetroFromHash;
