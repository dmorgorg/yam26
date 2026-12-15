const pageModules = import.meta.glob('/src/routes/birds/*/+page.svelte', { eager: true });

export const count = $state(
	Object.fromEntries(
		Object.entries(pageModules).map(([path, mod]) => [
			path.replace(/^.*birds\/([^/]+)\/\+page\.svelte$/, '$1'),
			/** @type {{ imagesArray: unknown[] }} */ (mod).imagesArray.length
		])
	)
);
