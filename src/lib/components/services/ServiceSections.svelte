<script lang="ts">
	const services = [
		{
			title: 'Rakentaminen',
			description:
				'Uudisrakennukset, lisärakennukset ja muut rakennustyöt suunnittelusta toteutukseen.',
			items: [
				'Uudisrakennukset',
				'Lisärakennukset esim. varastot, autotallit',
				'Laajennukset ja muut rakennustyöt'
			],
			image: '/images/palvelut/rakentaminen',
			alt: 'Vaalea puuverhoiltu talo metsäisessä pihassa, kukkaistutuksia etualalla.',
			imageSide: 'right'
		},
		{
			title: 'Remontit',
			description:
				'Kodin sisätilojen remontit, kuten keittiöt, saunat, kylpyhuoneet ja muut huoneistoremontit.',
			items: [
				'Sisäremontit ja pintatyöt',
				'Keittiö-, kylpyhuone- ja saunaremontit',
				'Tilamuutokset ja kunnostukset'
			],
			image: '/images/palvelut/lattian-korjaus',
			alt: 'Keskeneräisessä sisätilassa puulankkuja, katkaisusaha ja työvälineitä.',
			imageSide: 'left'
		},
		{
			title: 'Korjaukset',
			description: 'Pienet ja suuremmat korjaustyöt sekä rakennusten kunnostukset tarpeen mukaan.',
			items: [
				'Vahinkokorjaukset',
				'Rakenteiden korjaukset ja kunnostukset',
				'Korjaus- ja huoltotyöt'
			],
			image: '/images/palvelut/korjaukset',
			alt: 'Sisätilan lattialle pinottuja punaruskeita kattotiiliä.',
			imageSide: 'right'
		},
		{
			title: 'Terassit ja ulkorakennukset',
			description: 'Terassit, aidat, piharakenteet ja ulkorakennukset.',
			items: ['Terassit ja patiot', 'Aidat ja rakenteet', 'Ulkorakennukset'],
			image: '/images/palvelut/terassit-ja-ulkorakennukset',
			alt: 'Talon vierustan puuterassi, puukaide ja rimoitettu näkösuoja.',
			imageSide: 'left'
		}
	] as const;
</script>

<div>
	{#each services as service, index (service.title)}
		<section
			class="{index % 2 === 0 ? 'bg-rti-surface' : 'bg-rti-surface-alt'} py-10 sm:py-12 lg:py-8"
			aria-labelledby="service-{index + 1}-title"
		>
			<div
				class="content-width grid items-start gap-7 sm:gap-9 lg:grid-cols-[minmax(0,9fr)_minmax(0,11fr)] lg:items-center lg:gap-14 {service.imageSide ===
				'left'
					? 'xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]'
					: 'xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]'} xl:gap-0"
			>
				<div
					class="relative z-10 min-w-0 {index % 2 === 0
						? 'xl:bg-rti-surface'
						: 'xl:bg-rti-surface-alt'} {service.imageSide === 'left'
						? 'lg:order-2 xl:-ml-8 xl:rounded-l-lg xl:pl-10'
						: 'lg:order-1 xl:-mr-8 xl:rounded-r-lg xl:pr-10'} xl:py-6"
				>
					<p class="font-serif text-xl leading-none text-rti-accent" aria-hidden="true">
						{String(index + 1).padStart(2, '0')}
					</p>
					<h2
						id="service-{index + 1}-title"
						class="mt-3 font-serif text-3xl leading-tight font-bold text-balance sm:text-4xl"
					>
						{service.title}
					</h2>
					<div class="my-4 h-0.5 w-10 bg-rti-accent" aria-hidden="true"></div>
					<p class="max-w-xl leading-relaxed text-rti-text-secondary sm:text-lg">
						{service.description}
					</p>
					<ul class="mt-4 space-y-2 text-rti-text-secondary">
						{#each service.items as item (item)}
							<li class="flex gap-3 leading-snug">
								<svg
									class="mt-0.5 size-5 shrink-0 text-rti-accent"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2.5"
									stroke-linecap="round"
									stroke-linejoin="round"
									aria-hidden="true"
									focusable="false"
								>
									<path d="m5 12 4 4L19 6" />
								</svg>
								<span>{item}</span>
							</li>
						{/each}
					</ul>
				</div>
				<figure class="min-w-0 {service.imageSide === 'left' ? 'lg:order-1' : 'lg:order-2'}">
					<picture class="block overflow-hidden rounded-lg bg-rti-background">
						<source type="image/avif" srcset="{service.image}.avif" />
						<source type="image/webp" srcset="{service.image}.webp" />
						<img
							src="{service.image}.jpg"
							alt={service.alt}
							width="600"
							height="300"
							loading="lazy"
							decoding="async"
							class="block h-auto w-full"
						/>
					</picture>
				</figure>
			</div>
		</section>
	{/each}
</div>
