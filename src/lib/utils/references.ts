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

// Image descriptions are based on the visible thumbnails; review them against the full-size photos.
export const references: readonly Reference[] = [
	{
		id: 'rakentaminen',
		title: 'Rakentaminen',
		description: 'Rakentamiseen liittyviä kuvia.',
		images: [
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/01.webp',
				full: '/images/references/gallery/rakentaminen/full-size/01.webp',
				alt: 'Tummansinisen talon sivu ja pihatie'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/02.webp',
				full: '/images/references/gallery/rakentaminen/full-size/02.webp',
				alt: 'Tummansininen talo ja pihan kulkuväylä'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/03.webp',
				full: '/images/references/gallery/rakentaminen/full-size/03.webp',
				alt: 'Tummansinisen talon julkisivu pihan puolelta'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/04.webp',
				full: '/images/references/gallery/rakentaminen/full-size/04.webp',
				alt: 'Vaalea talo, kuisti ja aidattu piha'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/05.webp',
				full: '/images/references/gallery/rakentaminen/full-size/05.webp',
				alt: 'Puupaneelilla verhoiltu sisätila ja ovi'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/06.webp',
				full: '/images/references/gallery/rakentaminen/full-size/06.webp',
				alt: 'Puupaneelilla verhoiltu huone ja ikkuna'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/07.webp',
				full: '/images/references/gallery/rakentaminen/full-size/07.webp',
				alt: 'Puupaneelilla verhoiltu sisätila'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/08.webp',
				full: '/images/references/gallery/rakentaminen/full-size/08.webp',
				alt: 'Pieni sininen piharakennus ja puuterassi'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/09.webp',
				full: '/images/references/gallery/rakentaminen/full-size/09.webp',
				alt: 'Sisätila, jossa näkyy tulisija ja rakennustarvikkeita'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/10.webp',
				full: '/images/references/gallery/rakentaminen/full-size/10.webp',
				alt: 'Vaalea yksikerroksinen talo puiden reunustamalla pihalla'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/11.webp',
				full: '/images/references/gallery/rakentaminen/full-size/11.webp',
				alt: 'Vaalea talo ja piharakennuksen katto puiden takana'
			},
			{
				thumbnail: '/images/references/gallery/rakentaminen/thumbnail/12.webp',
				full: '/images/references/gallery/rakentaminen/full-size/12.webp',
				alt: 'Vaalean rakennuksen pitkä sivu ja ikkunat'
			}
		]
	},
	{
		id: 'remontit-ja-korjaukset',
		title: 'Remontit ja korjaukset',
		description: 'Remontteihin ja korjauksiin liittyviä kuvia.',
		images: [
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/01.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/01.webp',
				alt: 'Puulattian rakenne ja avattu lattia-alue'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/02.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/02.webp',
				alt: 'Lattiarakenteita ja rakennustarvikkeita sisätilassa'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/03.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/03.webp',
				alt: 'Punainen ulkoseinä ja rakennustelineet'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/04.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/04.webp',
				alt: 'Puurakenteinen seinä ja avoin oviaukko'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/05.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/05.webp',
				alt: 'Puurakenteinen seinä ja oviaukko lähikuvassa'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/06.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/06.webp',
				alt: 'Vaalea laatoitettu lattia ja seinän reunaa'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/07.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/07.webp',
				alt: 'Lattian vaalea ja punertava laatoitus'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/08.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/08.webp',
				alt: 'Laatoitettu lattia huoneen nurkassa'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/09.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/09.webp',
				alt: 'Punertavan ruskea oven paneelit ja ovenkahva'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/10.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/10.webp',
				alt: 'Laatoitettu huone ja seinään asennettu putki'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/11.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/11.webp',
				alt: 'Punertavan ruskea laatoitus ja lattiakaivo'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/12.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/12.webp',
				alt: 'Lattialaattoja ja punatiiliä sisätilassa'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/13.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/13.webp',
				alt: 'Huone, jossa on punertava lattia ja ikkuna'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/14.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/14.webp',
				alt: 'Pitkä kapea työmaa-alue ja maahan asennettu rakenne'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/15.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/15.webp',
				alt: 'Rakennustyömaan kaivanto ja pitkittäinen rakenne'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/16.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/16.webp',
				alt: 'Suorakulmainen työmaa-alue ja reunarakenteet'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/17.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/17.webp',
				alt: 'Työmaa-alue, jossa näkyy pohjarakenteita'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/18.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/18.webp',
				alt: 'Puurunkoisen ulkorakennuksen seinä rakenteilla'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/19.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/19.webp',
				alt: 'Puurunkoisen piharakennuksen seinät ja kattorakenteet'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/20.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/20.webp',
				alt: 'Valmis puinen terassi ja kaide'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/21.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/21.webp',
				alt: 'Puinen aita ja portti pihalla'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/22.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/22.webp',
				alt: 'Neliönmuotoinen allas tai kaukalo sisätilassa'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/23.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/23.webp',
				alt: 'Puinen lattiarakenne ja keskellä oleva lattiakaivo'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/24.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/24.webp',
				alt: 'Puinen lattiarakenne ja keskellä oleva lattiakaivo'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/25.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/25.webp',
				alt: 'Lattiarakenne, lattiakaivo ja putkia'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/26.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/26.webp',
				alt: 'Puupaneloitu sisätila ja näkyvät kattorakenteet'
			},
			{
				thumbnail: '/images/references/gallery/remontit-ja-korjaukset/thumbnail/27.webp',
				full: '/images/references/gallery/remontit-ja-korjaukset/full-size/27.webp',
				alt: 'Lämminsävyinen puupaneloitu huone ja kattovalot'
			}
		]
	},
	{
		id: 'terassit-ja-ulkorakennukset',
		title: 'Terassit ja ulkorakennukset',
		description: 'Terasseihin ja ulkorakennuksiin liittyviä kuvia.',
		images: [
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/01.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/01.webp',
				alt: 'Puinen terassi ja portaat pihalla'
			},
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/02.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/02.webp',
				alt: 'Puinen terassi talon seinustalla'
			},
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/03.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/03.webp',
				alt: 'Laaja puuterassi rakennuksen vieressä'
			},
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/04.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/04.webp',
				alt: 'Puinen terassi ja kaiteet rakennuksen edustalla'
			},
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/05.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/05.webp',
				alt: 'Puuterassi ja talon sisäänkäynti'
			},
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/06.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/06.webp',
				alt: 'Puinen terassi läheltä ja sen kaiderakenne'
			},
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/07.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/07.webp',
				alt: 'Pienen puisen piharakennuksen sisätila ja hyllyt'
			},
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/08.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/08.webp',
				alt: 'Punainen piharakennus ja keskeneräinen terassi'
			},
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/09.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/09.webp',
				alt: 'Punainen piharakennus ja puinen terassi'
			},
			{
				thumbnail: '/images/references/gallery/terassit-ja-ulkorakennukset/thumbnail/10.webp',
				full: '/images/references/gallery/terassit-ja-ulkorakennukset/full-size/10.webp',
				alt: 'Punainen piharakennus pihalla ja terassi edustalla'
			}
		]
	},
	{
		id: 'saunat',
		title: 'Saunat',
		description: 'Saunoihin ja niiden rakenteisiin liittyviä kuvia.',
		images: [
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/01.webp',
				full: '/images/references/gallery/saunat/full-size/01.webp',
				alt: 'Puiset saunanlauteet ylhäältä kuvattuna'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/02.webp',
				full: '/images/references/gallery/saunat/full-size/02.webp',
				alt: 'Saunan puiset lauteet ja nurkkaus'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/03.webp',
				full: '/images/references/gallery/saunat/full-size/03.webp',
				alt: 'Puiset saunanlauteet ja vaalea seinäpaneeli'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/04.webp',
				full: '/images/references/gallery/saunat/full-size/04.webp',
				alt: 'Saunan lauteiden kulma ja seinäpaneeli'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/05.webp',
				full: '/images/references/gallery/saunat/full-size/05.webp',
				alt: 'Laatoitettu lattia ja matala kivireunainen rakenne'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/06.webp',
				full: '/images/references/gallery/saunat/full-size/06.webp',
				alt: 'Keskeneräinen ulkorakenne pihalla'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/07.webp',
				full: '/images/references/gallery/saunat/full-size/07.webp',
				alt: 'Matala rakennuksen pohjarakenne pihalla'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/08.webp',
				full: '/images/references/gallery/saunat/full-size/08.webp',
				alt: 'Matala puurakenne rakenteilla puiden keskellä'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/09.webp',
				full: '/images/references/gallery/saunat/full-size/09.webp',
				alt: 'Puiset saunanlauteet ja askelmat'
			},
			{
				thumbnail: '/images/references/gallery/saunat/thumbnail/10.webp',
				full: '/images/references/gallery/saunat/full-size/10.webp',
				alt: 'Puiset saunanlauteet ja lattia lähikuvassa'
			}
		]
	}
];
