<script lang="ts">
	const references = [
		{
			slug: 'ulkorakennuksen-rakennus',
			title: 'Ulkorakennuksen rakennus',
			alt: 'Punainen ulkorakennus, puuterassi ja portaat metsän reunassa.'
		},
		{
			slug: 'uuden-talon-rakennus',
			title: 'Uuden talon rakennus',
			alt: 'Vaalean talon puuverhoiltu julkisivu ja istutuksia sen edustalla.'
		},
		{
			slug: 'uuden-talon-rakennus-2',
			title: 'Uuden talon rakennus 2',
			alt: 'Sinisen puuverhoillun talon katettu sisäänkäynti ja valkoiset portaat.'
		},
		{
			slug: 'uuden-terassin-rakennus',
			title: 'Uuden terassin rakennus',
			alt: 'Talon vierustan puuterassi, puukaide ja rimoitettu näkösuoja.'
		}
	] as const;

	// Match content-width gutters, the 24px card gap and the 1:2 section split at xl.
	const imageSizes =
		'(min-width: 1488px) 425px, (min-width: 1280px) calc((100vw - 212px) / 3), (min-width: 1024px) calc((100vw - 152px) / 2), (min-width: 640px) calc((100vw - 88px) / 2), calc(100vw - 40px)';
</script>

<div class="bg-rti-surface-alt">
	<section
		class="mx-auto max-w-[2400px] py-12 sm:py-16 lg:py-20"
		aria-labelledby="references-heading"
	>
		<div class="content-width grid gap-8 sm:gap-10 xl:grid-cols-[1fr_2fr] xl:gap-12">
			<div>
				<h2 id="references-heading" class="text-3xl leading-tight font-bold sm:text-4xl">
					Referenssit
				</h2>
				<div class="my-5 h-0.5 w-10 bg-rti-accent" aria-hidden="true"></div>
				<p class="max-w-prose leading-relaxed text-rti-text-secondary">
					Kuvia neljästä rakennuskohteesta. Tarkemmat kohdetiedot odottavat hyväksyntää.
				</p>
			</div>
			<ul class="grid gap-6 sm:grid-cols-2">
				{#each references as reference (reference.slug)}
					{@const coverPath = `/images/references/${reference.slug}/cover`}
					<li class="min-w-0">
						<div
							class="group flex h-full min-w-0 flex-col overflow-hidden rounded-lg border border-rti-olive/50 bg-rti-surface shadow-md hover:shadow-md/20 motion-safe:transition-[transform,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5"
						>
							<picture class="block shrink-0 overflow-hidden bg-rti-olive">
								<source
									type="image/avif"
									srcset={`${coverPath}/640.avif 640w, ${coverPath}/960.avif 960w`}
									sizes={imageSizes}
								/>
								<img
									src={`${coverPath}/640.webp`}
									srcset={`${coverPath}/640.webp 640w, ${coverPath}/960.webp 960w`}
									sizes={imageSizes}
									alt={reference.alt}
									width="960"
									height="720"
									loading="lazy"
									decoding="async"
									class="block aspect-[4/3] w-full object-cover motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:scale-105"
								/>
							</picture>
							<div class="flex-1 bg-rti-olive p-5 wrap-anywhere text-rti-text-inverse sm:p-6">
								<h3 class="text-xl leading-snug font-bold">{reference.title}</h3>
								<p class="mt-2 text-sm leading-relaxed">
									Tarkemmat kohdetiedot odottavat hyväksyntää.
								</p>
							</div>
						</div>
					</li>
				{/each}
			</ul>
		</div>
	</section>
</div>
