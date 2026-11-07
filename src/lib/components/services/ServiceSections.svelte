<script lang="ts">
	const services = [
		{
			title: 'Rakentaminen',
			description:
				'Uudisrakennukset, lisärakennukset ja muut rakennustyöt suunnittelusta toteutukseen.',
			items: [
				'Uudisrakennukset',
				'Lisärakennukset (esim. varastot, autotallit)',
				'Laajennukset ja muut rakennustyöt'
			],
			image: '/images/references/uuden-talon-rakennus/cover',
			alt: 'Vaalean talon puuverhoiltu julkisivu ja istutuksia sen edustalla.',
			imageSide: 'right'
		},
		{
			title: 'Remontit',
			description:
				'Kodin sisätilojen remontit, kuten keittiöt, kylpyhuoneet ja muut huoneistoremontit.',
			items: [
				'Sisäremontit ja pintatyöt',
				'Keittiö- ja kylpyhuoneremontit',
				'Tilamuutokset ja kunnostukset'
			]
		},
		{
			title: 'Korjaukset',
			description: 'Pienet ja suuremmat korjaustyöt sekä rakennusten kunnostukset tarpeen mukaan.',
			items: [
				'Vahinkokorjaukset',
				'Rakenteiden korjaukset ja kunnostukset',
				'Pienet korjaus- ja huoltotyöt'
			]
		},
		{
			title: 'Terassit ja ulkorakennukset',
			description: 'Terassit, aidat, piharakenteet ja ulkorakennukset.',
			items: ['Terassit ja patiot', 'Aidat ja rakenteet', 'Ulkorakennukset'],
			image: '/images/references/uuden-terassin-rakennus/cover',
			alt: 'Talon vierustan puuterassi, puukaide ja rimoitettu näkösuoja.',
			imageSide: 'left'
		}
	] as const;

	const imageSizes =
		'(min-width: 1496px) 720px, (min-width: 1024px) 52vw, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)';
</script>

<div>
	{#each services as service, index (service.title)}
		<section
			class="{index % 2 === 0 ? 'bg-rti-surface' : 'bg-rti-surface-alt'} py-10 sm:py-12 lg:py-8"
			aria-labelledby="service-{index + 1}-title"
			aria-describedby="service-draft-note"
		>
			<div
				class="content-width {'image' in service
					? 'grid items-start gap-7 sm:gap-9 lg:grid-cols-[minmax(0,9fr)_minmax(0,11fr)] lg:gap-14'
					: ''}"
			>
				<div
					class="min-w-0 {'image' in service ? '' : 'max-w-2xl'} {'imageSide' in service &&
					service.imageSide === 'left'
						? 'lg:order-2'
						: 'lg:order-1'}"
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
					{#if 'items' in service}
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
					{/if}
				</div>
				{#if 'image' in service}
					<figure class="min-w-0 {service.imageSide === 'left' ? 'lg:order-1' : 'lg:order-2'}">
						<picture class="block overflow-hidden rounded-lg bg-rti-background">
							<source
								type="image/avif"
								srcset="{service.image}/640.avif 640w, {service.image}/960.avif 960w"
								sizes={imageSizes}
							/>
							<img
								src="{service.image}/640.webp"
								srcset="{service.image}/640.webp 640w, {service.image}/960.webp 960w"
								sizes={imageSizes}
								alt={service.alt}
								width="960"
								height="720"
								loading="lazy"
								decoding="async"
								class="block aspect-video w-full object-cover"
							/>
						</picture>
					</figure>
				{/if}
			</div>
		</section>
	{/each}
</div>
