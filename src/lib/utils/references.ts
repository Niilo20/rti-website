export type ReferenceImage = {
	thumbnail: string;
	full: string;
	alt: string;
};

export type Reference = {
	id: string;
	title: string;
	description: string;
	location?: string;
	highlights?: readonly string[];
	images: readonly ReferenceImage[];
};

// Add a project only after its facts and matching thumbnails/full-size images are confirmed.
export const references: readonly Reference[] = [];
