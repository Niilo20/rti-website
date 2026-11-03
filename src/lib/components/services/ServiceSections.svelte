<script lang="ts">
	const services = [
		{
			number: '01',
			title: 'Remontit',
			description: 'Keittiöt, kylpyhuoneet, sisätilat ja pintaremontit.',
			surface: 'bg-rti-surface',
			visualSurface: 'bg-rti-background/60',
			icon: 'home',
			textOrder: 'lg:order-1',
			visualOrder: 'lg:order-2'
		},
		{
			number: '02',
			title: 'Rakentaminen',
			description: 'Uudisrakennukset, lisärakennukset ja rakennustyöt.',
			surface: 'bg-rti-surface-alt',
			textOrder: 'lg:order-2',
			visualOrder: 'lg:order-1',
			image: {
				base: '/images/references/uuden-talon-rakennus/cover/',
				alt: 'Vaalean talon puuverhoiltu julkisivu ja istutuksia sen edustalla.'
			}
		},
		{
			number: '03',
			title: 'Korjaukset',
			description: 'Vahinkokorjaukset, huollot ja pienet tai suuret korjaukset.',
			surface: 'bg-rti-surface',
			visualSurface: 'bg-rti-background/60',
			icon: 'hammer',
			textOrder: 'lg:order-1',
			visualOrder: 'lg:order-2'
		},
		{
			number: '04',
			title: 'Terassit & pihatyöt',
			description: 'Terassit, aidat ja piharakenteet.',
			surface: 'bg-rti-surface-alt',
			textOrder: 'lg:order-2',
			visualOrder: 'lg:order-1',
			image: {
				base: '/images/references/uuden-terassin-rakennus/cover/',
				alt: 'Talon vierustan puuterassi, puukaide ja rimoitettu näkösuoja.'
			}
		}
	] as const;
</script>

{#each services as service (service.number)}
	<section
		class="{service.surface} py-10 sm:py-12 lg:py-14"
		aria-labelledby="service-{service.number}"
		aria-describedby="service-draft-note"
	>
		<div class="content-width grid items-center gap-7 sm:gap-9 lg:grid-cols-2 lg:gap-16">
			<div class="order-1 min-w-0 {service.textOrder}">
				<p class="mb-3 font-serif text-xl leading-none text-rti-accent" aria-hidden="true">
					{service.number}
				</p>
				<h2
					id="service-{service.number}"
					class="font-serif text-3xl leading-tight font-bold text-balance sm:text-4xl"
				>
					{service.title}
				</h2>
				<div class="my-4 h-0.5 w-10 bg-rti-accent" aria-hidden="true"></div>
				<p class="max-w-xl text-base leading-relaxed text-rti-text-secondary sm:text-lg">
					{service.description}
				</p>
			</div>

			{#if 'image' in service}
				<figure
					class="order-2 min-w-0 lg:order-{service.number === '02' || service.number === '04'
						? '1'
						: '2'}"
				>
					<picture>
						<source
							type="image/avif"
							srcset="{service.image.base}640.avif 640w, {service.image.base}960.avif 960w"
							sizes="(min-width: 1496px) 648px, (min-width: 1024px) calc((100vw - 192px) / 2), (min-width: 640px) calc((100vw - 164px) / 2), calc(100vw - 40px)"
						/>
						<source
							type="image/webp"
							srcset="{service.image.base}640.webp 640w, {service.image.base}960.webp 960w"
							sizes="(min-width: 1496px) 648px, (min-width: 1024px) calc((100vw - 192px) / 2), (min-width: 640px) calc((100vw - 164px) / 2), calc(100vw - 40px)"
						/>
						<img
							src="{service.image.base}960.jpg"
							srcset="{service.image.base}640.jpg 640w, {service.image.base}960.jpg 960w"
							sizes="(min-width: 1496px) 648px, (min-width: 1024px) calc((100vw - 192px) / 2), (min-width: 640px) calc((100vw - 164px) / 2), calc(100vw - 40px)"
							alt={service.image.alt}
							width="960"
							height="720"
							loading="lazy"
							decoding="async"
							class="aspect-[4/3] w-full object-cover"
						/>
					</picture>
					<figcaption class="mt-2 text-xs text-rti-text-secondary">Referenssikuva</figcaption>
				</figure>
			{:else}
				<div
					class="{service.visualSurface} order-2 flex min-h-44 items-center justify-center sm:min-h-56 lg:min-h-64 {service.visualOrder}"
					aria-hidden="true"
				>
					{#if service.icon === 'home'}
						<svg
							class="size-24 text-rti-olive sm:size-28"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.25"
							stroke-linecap="round"
							stroke-linejoin="round"
						>
							<path d="m3 10 9-7 9 7M5 9v12h14V9M9 21v-8h6v8" />
						</svg>
					{:else}
						<svg
							class="size-24 text-rti-accent sm:size-28"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.25"
							stroke-linecap="round"
							stroke-linejoin="round"
						>
							<path d="m13 3 8 8-3 3-2-2L6 22l-3-3L13 9l-3-3Z" />
						</svg>
					{/if}
				</div>
			{/if}
		</div>
	</section>
{/each}
