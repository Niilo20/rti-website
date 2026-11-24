<script lang="ts">
	import { contactEmail } from '#lib/contact.ts';
</script>

<article class="content-width py-12 sm:py-16 lg:py-20" aria-labelledby="accessibility-heading">
	<div class="max-w-3xl">
		<p class="text-sm font-semibold tracking-widest text-rti-accent uppercase">
			Vapaaehtoinen saavutettavuustieto
		</p>
		<h1
			id="accessibility-heading"
			class="mt-4 font-serif text-3xl leading-tight font-bold sm:text-4xl"
		>
			Saavutettavuusseloste
		</h1>
		<p class="mt-6 text-base leading-relaxed text-rti-text-secondary sm:text-lg">
			Tavoitteena on, että Rakennustyö Immosen verkkosivustolta on helppo löytää tietoa ja että
			sivustoa voi käyttää erilaisilla laitteilla ja apuvälineillä. Tämä vapaaehtoinen seloste
			kertoo tehdystä arvioinnista ja sen rajoista. Se ei ole todistus täydestä WCAG 2.1- tai 2.2 AA
			-vaatimustenmukaisuudesta.
		</p>
		<p class="mt-4 text-sm leading-relaxed text-rti-text-secondary">
			Laadittu <time datetime="2026-11-24">24.11.2026</time>.
		</p>
		<div class="mt-8 border-l-4 border-rti-accent bg-rti-surface p-5 sm:p-6">
			<p class="font-semibold">Luonnos – odottaa hyväksyntää ennen julkaisua</p>
			<p class="mt-2 leading-relaxed text-rti-text-secondary">
				Sivuston omistajan ja Mikon tulee hyväksyä selosteen sanamuoto ja vahvistaa jäljempänä
				ehdotettu palautekanava. Sivusto on edelleen kehitysvaiheessa.
			</p>
		</div>

		<div class="mt-10 space-y-10 text-base leading-relaxed text-rti-text-secondary sm:text-lg">
			<section aria-labelledby="scope-heading">
				<h2 id="scope-heading" class="font-serif text-2xl font-bold text-rti-text-primary">
					Mitä on arvioitu?
				</h2>
				<p class="mt-4">
					Arviointi on koskenut etusivua sekä Palvelut-, Referenssit-, Mikko- ja Yhteys-sivuja.
					Tarkistuksissa on käsitelty muun muassa sivurakennetta, näppäimistökäyttöä,
					mobiilivalikkoa, kuvagallerioita ja kuvien suurennusnäkymää, tekstin suurentamista sekä
					yhteystietolinkkejä. Tämä uusi selostesivu ei kuulunut aiempaan viiden sivun arviointiin.
				</p>
			</section>

			<section aria-labelledby="assessment-heading">
				<h2 id="assessment-heading" class="font-serif text-2xl font-bold text-rti-text-primary">
					Mihin arvio perustuu?
				</h2>
				<p class="mt-4">
					Arvio on tehty sivuston kehitystyön yhteydessä omana arviointina, ei ulkopuolisena
					saavutettavuusauditointina. Selainpohjainen tarkistus kirjattiin 21.11.2026. Siinä
					käytettiin Chromium-selainta, automatisoituja axe-tarkistuksia sekä näppäimistö- ja
					asettelutestejä. Havaittuihin ongelmiin tehtiin kohdennettuja korjauksia 21.–23.11.2026.
				</p>
				<p class="mt-4">
					Omistaja on lisäksi ilmoittanut tarkistaneensa selaimen zoomauksen ja tekstin
					suurentamisen, näppäimistökäytön, mobiilivalikon, galleriat ja kuvien suurennusnäkymän,
					yhteystietolinkit sekä ulkoasun, myös iPhone 11 -puhelimella. Orca-ruudunlukijalla tehtiin
					lyhyt etusivun otsikoiden kokeilu. Nämä tulokset oli koottu 23.11.2026 mennessä; testaus
					ei kata kaikkia käyttötapoja.
				</p>
				<p class="mt-4">
					Etusivun mobiili-Lighthouse-tarkistus 23.11.2026 antoi saavutettavuudelle 100 pistettä
					yhdessä ajossa. Automaattinen pistemäärä ei yksin osoita sivuston saavutettavuutta.
				</p>
			</section>

			<section aria-labelledby="limitations-heading">
				<h2 id="limitations-heading" class="font-serif text-2xl font-bold text-rti-text-primary">
					Arvioinnin rajat ja jatkotarkistukset
				</h2>
				<p class="mt-4">
					Aiemmassa selainarvioinnissa havaitut tekstin rivityksen, kuvien päällä olevan tekstin
					kontrastin sekä gallerian ja suurennusnäkymän käytön ongelmat on korjattu. Tämä ei takaa,
					ettei sivustossa olisi muita saavutettavuuspuutteita.
				</p>
				<ul class="mt-4 list-disc space-y-3 pl-6">
					<li>
						Kaikkien sivujen ja valintaikkunoiden kokonaisia käyttökulkuja ruudunlukijalla ei ole
						kattavasti testattu.
					</li>
					<li>Kaikkia selain-, laite- ja apuvälineyhdistelmiä ei ole tarkistettu.</li>
					<li>Tämän selostesivun lopullinen käyttäjätestaus ja omistajan tarkistus ovat kesken.</li>
				</ul>
				<p class="mt-4">
					Nämä ovat arvioinnin rajoja, eivät sellaisenaan todettuja toimintahäiriöitä. Selosteen
					tiedot tulee tarkistaa sivuston ja testitulosten muuttuessa.
				</p>
			</section>

			<section aria-labelledby="feedback-heading">
				<h2 id="feedback-heading" class="font-serif text-2xl font-bold text-rti-text-primary">
					Palaute saavutettavuudesta
				</h2>
				<p class="mt-4">
					Ehdotettu palautekanava on yrityksen sähköposti:
					<a
						href={`mailto:${contactEmail.address}`}
						class="underline underline-offset-4 hover:text-rti-text-primary focus-visible:outline-rti-accent"
						>{contactEmail.address}</a
					>. Osoite on vahvistettu yrityksen yhteystiedoksi, mutta sen käyttö
					saavutettavuuspalautteeseen odottaa omistajan ja Mikon vahvistusta ennen julkaisua.
				</p>
				<p class="mt-4">
					Palautteessa voi kertoa, millä sivulla ongelma ilmeni, mitä yritti tehdä ja mitä selainta
					tai apuvälinettä käytti. Palautteeseen ei tarvitse liittää arkaluonteisia tietoja.
				</p>
			</section>
		</div>
	</div>
</article>
