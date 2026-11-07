<script lang="ts">
	const services = [
		{
			title: 'Remontit',
			description: 'Keittiöt, kylpyhuoneet, sisätilat ja pintaremontit.',
			image: '/images/references/uuden-talon-rakennus/cover',
			alt: 'Vaalean talon puuverhoiltu julkisivu ja istutuksia sen edustalla.'
		},
		{
			title: 'Rakentaminen',
			description: 'Uudisrakennukset, lisärakennukset ja rakennustyöt.',
			image: '/images/references/ulkorakennuksen-rakennus/cover',
			alt: 'Punainen ulkorakennus, puuterassi ja portaat metsän reunassa.'
		},
		{
			title: 'Korjaukset',
			description: 'Vahinkokorjaukset, huollot ja pienet tai suuret korjaukset.',
			image: '/images/references/uuden-talon-rakennus-2/cover',
			alt: 'Sinisen puuverhoillun talon katettu sisäänkäynti ja valkoiset portaat.'
		},
		{
			title: 'Terassit & pihatyöt',
			description: 'Terassit, aidat ja piharakenteet.',
			image: '/images/references/uuden-terassin-rakennus/cover',
			alt: 'Talon vierustan puuterassi, puukaide ja rimoitettu näkösuoja.'
		}
	] as const;

	const imageSizes =
		'(min-width: 1536px) 620px, (min-width: 1024px) 45vw, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)';
</script>

<div>
	{#each services as service, index (service.title)}
		<section
			class="{index % 2 === 0 ? 'bg-rti-surface' : 'bg-rti-surface-alt'} py-10 sm:py-12 lg:py-14"
			aria-labelledby="service-{index + 1}-title"
		>
			<div
				class="content-width grid items-center gap-7 sm:gap-8 lg:gap-12 {index % 2 === 0
					? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]'
					: 'lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]'}"
			>
				<div class="min-w-0 {index % 2 === 1 ? 'lg:order-2' : ''}">
					<p class="text-sm font-semibold tracking-[0.14em] text-rti-accent">
						<span class="sr-only">Palvelu </span>{String(index + 1).padStart(2, '0')}
					</p>
					<h2
						id="service-{index + 1}-title"
						class="mt-2 text-3xl leading-tight font-bold sm:text-4xl"
					>
						{service.title}
					</h2>
					<p class="mt-3 max-w-prose leading-relaxed text-rti-text-secondary">
						{service.description}
					</p>
				</div>
				<picture
					class="block min-w-0 overflow-hidden rounded-lg bg-rti-surface-alt {index % 2 === 1
						? 'lg:order-1'
						: ''}"
				>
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
			</div>
		</section>
	{/each}
</div>
