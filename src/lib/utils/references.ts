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

// Development-only project labels and descriptions. Confirm factual content with Mikko before publication.
export const references: readonly Reference[] = [
	{
		id: 'bollsta',
		title: 'Kohde 01 – työnimi vahvistamatta',
		description: 'Kohteen nimi ja työn kuvaus odottavat Mikon vahvistusta.',
		images: [
			{
				thumbnail: '/images/references/gallery/bollsta/thumbnail/01.webp',
				full: '/images/references/gallery/bollsta/full-size/01.webp',
				alt: 'Keskeneräinen sisätila ja muurattu tulisija'
			},
			{
				thumbnail: '/images/references/gallery/bollsta/thumbnail/02.webp',
				full: '/images/references/gallery/bollsta/full-size/02.webp',
				alt: 'Vaalea yksikerroksinen talo pihan puolelta'
			},
			{
				thumbnail: '/images/references/gallery/bollsta/thumbnail/03.webp',
				full: '/images/references/gallery/bollsta/full-size/03.webp',
				alt: 'Vaalean talon julkisivu puiden takana'
			},
			{
				thumbnail: '/images/references/gallery/bollsta/thumbnail/04.webp',
				full: '/images/references/gallery/bollsta/full-size/04.webp',
				alt: 'Vaalean talon pitkä julkisivu ja sisäänkäynti'
			}
		]
	},
	{
		id: 'brodtorpp-hirsiseina-ja-lattia',
		title: 'Kohde 02 – työnimi vahvistamatta',
		description: 'Kohteen nimi ja työn kuvaus odottavat Mikon vahvistusta.',
		images: [
			{
				thumbnail: '/images/references/gallery/brodtorpp-hirsiseina-ja-lattia/thumbnail/01.webp',
				full: '/images/references/gallery/brodtorpp-hirsiseina-ja-lattia/full-size/01.webp',
				alt: 'Lattialautoja hirsiseinän vieressä'
			},
			{
				thumbnail: '/images/references/gallery/brodtorpp-hirsiseina-ja-lattia/thumbnail/02.webp',
				full: '/images/references/gallery/brodtorpp-hirsiseina-ja-lattia/full-size/02.webp',
				alt: 'Avoin lattiarakenne hirsirakennuksessa'
			},
			{
				thumbnail: '/images/references/gallery/brodtorpp-hirsiseina-ja-lattia/thumbnail/03.webp',
				full: '/images/references/gallery/brodtorpp-hirsiseina-ja-lattia/full-size/03.webp',
				alt: 'Punainen ulkoseinä ja avoin oviaukko'
			},
			{
				thumbnail: '/images/references/gallery/brodtorpp-hirsiseina-ja-lattia/thumbnail/04.webp',
				full: '/images/references/gallery/brodtorpp-hirsiseina-ja-lattia/full-size/04.webp',
				alt: 'Hirsiseinän pystyrakenteita sisältä'
			},
			{
				thumbnail: '/images/references/gallery/brodtorpp-hirsiseina-ja-lattia/thumbnail/05.webp',
				full: '/images/references/gallery/brodtorpp-hirsiseina-ja-lattia/full-size/05.webp',
				alt: 'Hirsiseinän ja lattian liittymä'
			}
		]
	},
	{
		id: 'brodtorpp-sauna',
		title: 'Kohde 03 – työnimi vahvistamatta',
		description: 'Kohteen nimi ja työn kuvaus odottavat Mikon vahvistusta.',
		images: [
			{
				thumbnail: '/images/references/gallery/brodtorpp-sauna/thumbnail/01.webp',
				full: '/images/references/gallery/brodtorpp-sauna/full-size/01.webp',
				alt: 'Puiset saunan lauteet läheltä'
			},
			{
				thumbnail: '/images/references/gallery/brodtorpp-sauna/thumbnail/02.webp',
				full: '/images/references/gallery/brodtorpp-sauna/full-size/02.webp',
				alt: 'Saunan lauteiden nurkkaus'
			},
			{
				thumbnail: '/images/references/gallery/brodtorpp-sauna/thumbnail/03.webp',
				full: '/images/references/gallery/brodtorpp-sauna/full-size/03.webp',
				alt: 'Rakennustyömaan betonilaatta ja harkkoja'
			},
			{
				thumbnail: '/images/references/gallery/brodtorpp-sauna/thumbnail/04.webp',
				full: '/images/references/gallery/brodtorpp-sauna/full-size/04.webp',
				alt: 'Keskeneräinen rakennuspohja ylhäältä kuvattuna'
			},
			{
				thumbnail: '/images/references/gallery/brodtorpp-sauna/thumbnail/05.webp',
				full: '/images/references/gallery/brodtorpp-sauna/full-size/05.webp',
				alt: 'Pieni rakennuspohja metsäisellä tontilla'
			},
			{
				thumbnail: '/images/references/gallery/brodtorpp-sauna/thumbnail/06.webp',
				full: '/images/references/gallery/brodtorpp-sauna/full-size/06.webp',
				alt: 'Puurunkoinen pieni rakennus metsässä'
			}
		]
	},
	{
		id: 'brodtorpp-tekninen-tila',
		title: 'Kohde 04 – työnimi vahvistamatta',
		description: 'Kohteen nimi ja työn kuvaus odottavat Mikon vahvistusta.',
		images: [
			{
				thumbnail: '/images/references/gallery/brodtorpp-tekninen-tila/thumbnail/01.webp',
				full: '/images/references/gallery/brodtorpp-tekninen-tila/full-size/01.webp',
				alt: 'Kaivanto ja putkia rakennuksen vieressä'
			},
			{
				thumbnail: '/images/references/gallery/brodtorpp-tekninen-tila/thumbnail/02.webp',
				full: '/images/references/gallery/brodtorpp-tekninen-tila/full-size/02.webp',
				alt: 'Puinen kaide rakennustyömaalla'
			},
			{
				thumbnail: '/images/references/gallery/brodtorpp-tekninen-tila/thumbnail/03.webp',
				full: '/images/references/gallery/brodtorpp-tekninen-tila/full-size/03.webp',
				alt: 'Suorakulmainen rakennuspohja ja sepeliä'
			},
			{
				thumbnail: '/images/references/gallery/brodtorpp-tekninen-tila/thumbnail/04.webp',
				full: '/images/references/gallery/brodtorpp-tekninen-tila/full-size/04.webp',
				alt: 'Rakennuspohja ja harkkoreuna'
			},
			{
				thumbnail: '/images/references/gallery/brodtorpp-tekninen-tila/thumbnail/05.webp',
				full: '/images/references/gallery/brodtorpp-tekninen-tila/full-size/05.webp',
				alt: 'Pienen rakennuksen avoin puurunkoinen seinä'
			},
			{
				thumbnail: '/images/references/gallery/brodtorpp-tekninen-tila/thumbnail/06.webp',
				full: '/images/references/gallery/brodtorpp-tekninen-tila/full-size/06.webp',
				alt: 'Puurunkoinen rakennus pihalla'
			}
		]
	},
	{
		id: 'brodtorpp-vierasmaja',
		title: 'Kohde 05 – työnimi vahvistamatta',
		description: 'Kohteen nimi ja työn kuvaus odottavat Mikon vahvistusta.',
		images: [
			{
				thumbnail: '/images/references/gallery/brodtorpp-vierasmaja/thumbnail/01.webp',
				full: '/images/references/gallery/brodtorpp-vierasmaja/full-size/01.webp',
				alt: 'Pienen huoneen puiset portaat ja kaiteet'
			},
			{
				thumbnail: '/images/references/gallery/brodtorpp-vierasmaja/thumbnail/02.webp',
				full: '/images/references/gallery/brodtorpp-vierasmaja/full-size/02.webp',
				alt: 'Punainen pieni rakennus ja keskeneräinen terassi'
			},
			{
				thumbnail: '/images/references/gallery/brodtorpp-vierasmaja/thumbnail/03.webp',
				full: '/images/references/gallery/brodtorpp-vierasmaja/full-size/03.webp',
				alt: 'Punainen piharakennus metsäisellä tontilla'
			},
			{
				thumbnail: '/images/references/gallery/brodtorpp-vierasmaja/thumbnail/04.webp',
				full: '/images/references/gallery/brodtorpp-vierasmaja/full-size/04.webp',
				alt: 'Punainen piharakennus ja puiset portaat'
			}
		]
	},
	{
		id: 'parveke',
		title: 'Kohde 06 – työnimi vahvistamatta',
		description: 'Kohteen nimi ja työn kuvaus odottavat Mikon vahvistusta.',
		images: [
			{
				thumbnail: '/images/references/gallery/parveke/thumbnail/01.webp',
				full: '/images/references/gallery/parveke/full-size/01.webp',
				alt: 'Puinen parveke ja pystypinnoista kaide'
			},
			{
				thumbnail: '/images/references/gallery/parveke/thumbnail/02.webp',
				full: '/images/references/gallery/parveke/full-size/02.webp',
				alt: 'Vaalea puinen parvekekaide rakennuksen vieressä'
			}
		]
	},
	{
		id: 'pellonreuna',
		title: 'Kohde 07 – työnimi vahvistamatta',
		description: 'Kohteen nimi ja työn kuvaus odottavat Mikon vahvistusta.',
		images: [
			{
				thumbnail: '/images/references/gallery/pellonreuna/thumbnail/01.webp',
				full: '/images/references/gallery/pellonreuna/full-size/01.webp',
				alt: 'Puupintainen sisätila ja ikkuna'
			},
			{
				thumbnail: '/images/references/gallery/pellonreuna/thumbnail/02.webp',
				full: '/images/references/gallery/pellonreuna/full-size/02.webp',
				alt: 'Puupintainen huone ja keskeneräinen lattia'
			},
			{
				thumbnail: '/images/references/gallery/pellonreuna/thumbnail/03.webp',
				full: '/images/references/gallery/pellonreuna/full-size/03.webp',
				alt: 'Puupintainen käytävä ja oviaukko'
			},
			{
				thumbnail: '/images/references/gallery/pellonreuna/thumbnail/04.webp',
				full: '/images/references/gallery/pellonreuna/full-size/04.webp',
				alt: 'Sininen talo ja piharakennus'
			},
			{
				thumbnail: '/images/references/gallery/pellonreuna/thumbnail/05.webp',
				full: '/images/references/gallery/pellonreuna/full-size/05.webp',
				alt: 'Sinisen talon julkisivu ja terassi'
			},
			{
				thumbnail: '/images/references/gallery/pellonreuna/thumbnail/06.webp',
				full: '/images/references/gallery/pellonreuna/full-size/06.webp',
				alt: 'Sinisen talon sivu ja ikkunoita'
			},
			{
				thumbnail: '/images/references/gallery/pellonreuna/thumbnail/07.webp',
				full: '/images/references/gallery/pellonreuna/full-size/07.webp',
				alt: 'Sininen talo pihan puolelta'
			},
			{
				thumbnail: '/images/references/gallery/pellonreuna/thumbnail/08.webp',
				full: '/images/references/gallery/pellonreuna/full-size/08.webp',
				alt: 'Sininen ulkorakennus pihalla'
			}
		]
	},
	{
		id: 'rakenteet',
		title: 'Kohde 08 – työnimi vahvistamatta',
		description: 'Kohteen nimi ja työn kuvaus odottavat Mikon vahvistusta.',
		images: [
			{
				thumbnail: '/images/references/gallery/rakenteet/thumbnail/01.webp',
				full: '/images/references/gallery/rakenteet/full-size/01.webp',
				alt: 'Punaiset lattialaatat sisätilassa'
			},
			{
				thumbnail: '/images/references/gallery/rakenteet/thumbnail/02.webp',
				full: '/images/references/gallery/rakenteet/full-size/02.webp',
				alt: 'Punaisen laattalattian yksityiskohta'
			},
			{
				thumbnail: '/images/references/gallery/rakenteet/thumbnail/03.webp',
				full: '/images/references/gallery/rakenteet/full-size/03.webp',
				alt: 'Laatoitettu lattia ja seinän alaosa'
			},
			{
				thumbnail: '/images/references/gallery/rakenteet/thumbnail/04.webp',
				full: '/images/references/gallery/rakenteet/full-size/04.webp',
				alt: 'Punaiset koristelaatat lähikuvassa'
			},
			{
				thumbnail: '/images/references/gallery/rakenteet/thumbnail/05.webp',
				full: '/images/references/gallery/rakenteet/full-size/05.webp',
				alt: 'Laatoitettu lattia ja putkiliitos'
			},
			{
				thumbnail: '/images/references/gallery/rakenteet/thumbnail/06.webp',
				full: '/images/references/gallery/rakenteet/full-size/06.webp',
				alt: 'Laattalattian keskeneräinen saumaus'
			},
			{
				thumbnail: '/images/references/gallery/rakenteet/thumbnail/07.webp',
				full: '/images/references/gallery/rakenteet/full-size/07.webp',
				alt: 'Irrallisia punaisia laattoja lattialla'
			},
			{
				thumbnail: '/images/references/gallery/rakenteet/thumbnail/08.webp',
				full: '/images/references/gallery/rakenteet/full-size/08.webp',
				alt: 'Punainen laattalattia ja puupintainen seinä'
			},
			{
				thumbnail: '/images/references/gallery/rakenteet/thumbnail/09.webp',
				full: '/images/references/gallery/rakenteet/full-size/09.webp',
				alt: 'Keskeneräinen lattiarakenne ja lattiakaivo'
			},
			{
				thumbnail: '/images/references/gallery/rakenteet/thumbnail/10.webp',
				full: '/images/references/gallery/rakenteet/full-size/10.webp',
				alt: 'Puinen lattiarunko ja viemäriputki'
			},
			{
				thumbnail: '/images/references/gallery/rakenteet/thumbnail/11.webp',
				full: '/images/references/gallery/rakenteet/full-size/11.webp',
				alt: 'Puinen lattiarunko rakennustyömaalla'
			},
			{
				thumbnail: '/images/references/gallery/rakenteet/thumbnail/12.webp',
				full: '/images/references/gallery/rakenteet/full-size/12.webp',
				alt: 'Lattiarakenteen puukoolaus ja kaivo'
			},
			{
				thumbnail: '/images/references/gallery/rakenteet/thumbnail/13.webp',
				full: '/images/references/gallery/rakenteet/full-size/13.webp',
				alt: 'Lattiarakenteen levytys ja putkiliitokset'
			},
			{
				thumbnail: '/images/references/gallery/rakenteet/thumbnail/14.webp',
				full: '/images/references/gallery/rakenteet/full-size/14.webp',
				alt: 'Keskeneräinen sisätila ja näkyvät kattorakenteet'
			}
		]
	},
	{
		id: 'saunat',
		title: 'Kohde 09 – työnimi vahvistamatta',
		description: 'Kohteen nimi ja työn kuvaus odottavat Mikon vahvistusta.',
		images: [
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/01.webp',
				full: '/images/references/gallery/saunat/full-size/01.webp',
				alt: 'Puupintainen saunan seinä ja ovi'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/02.webp',
				full: '/images/references/gallery/saunat/full-size/02.webp',
				alt: 'Puiset saunan lauteet sivulta'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/03.webp',
				full: '/images/references/gallery/saunat/full-size/03.webp',
				alt: 'Saunan lauteiden nurkkaus ja kiuas'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/04.webp',
				full: '/images/references/gallery/saunat/full-size/04.webp',
				alt: 'Saunan lauteet ja kaide'
			}
		]
	},
	{
		id: 'terassi-klamila',
		title: 'Kohde 10 – työnimi vahvistamatta',
		description: 'Kohteen nimi ja työn kuvaus odottavat Mikon vahvistusta.',
		images: [
			{
				thumbnail: '/images/references/gallery/terassi-klamila/thumbnail/01.webp',
				full: '/images/references/gallery/terassi-klamila/full-size/01.webp',
				alt: 'Puinen terassi piharakennuksen edessä'
			},
			{
				thumbnail: '/images/references/gallery/terassi-klamila/thumbnail/02.webp',
				full: '/images/references/gallery/terassi-klamila/full-size/02.webp',
				alt: 'Puinen terassi ja säleaita'
			},
			{
				thumbnail: '/images/references/gallery/terassi-klamila/thumbnail/03.webp',
				full: '/images/references/gallery/terassi-klamila/full-size/03.webp',
				alt: 'Terassi ja pystyrimoitettu seinä'
			},
			{
				thumbnail: '/images/references/gallery/terassi-klamila/thumbnail/04.webp',
				full: '/images/references/gallery/terassi-klamila/full-size/04.webp',
				alt: 'Puinen terassi ja piharakennus'
			},
			{
				thumbnail: '/images/references/gallery/terassi-klamila/thumbnail/05.webp',
				full: '/images/references/gallery/terassi-klamila/full-size/05.webp',
				alt: 'Terassin laudoitus ja kaide lähikuvassa'
			}
		]
	},
	{
		id: 'terassi-veikkola',
		title: 'Kohde 11 – työnimi vahvistamatta',
		description: 'Kohteen nimi ja työn kuvaus odottavat Mikon vahvistusta.',
		images: [
			{
				thumbnail: '/images/references/gallery/terassi-veikkola/thumbnail/01.webp',
				full: '/images/references/gallery/terassi-veikkola/full-size/01.webp',
				alt: 'Puinen terassi ja rakennus aurinkoisella pihalla'
			}
		]
	}
];
