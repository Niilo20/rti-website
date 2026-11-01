<script lang="ts">
	// Provisional categories require client confirmation. Replace null only after approval.
	const services = ['Remontit', 'Rakentaminen', 'Terassit', null] as const;
</script>

<section class="mx-auto max-w-[2400px] py-12 sm:py-16 lg:py-20" aria-labelledby="services-heading">
	<div class="content-width grid gap-8 sm:gap-10">
		<div>
			<h2 id="services-heading" class="text-3xl leading-tight font-bold sm:text-4xl">Palvelut</h2>
			<div class="my-5 h-0.5 w-10 bg-rti-accent" aria-hidden="true"></div>
			<p class="max-w-prose leading-relaxed text-rti-text-secondary">
				Kehitysversio. Palvelujen nimet ja kuvaukset odottavat asiakkaan vahvistusta. Neljäs palvelu
				on vielä avoin.
			</p>
		</div>
		<!-- Shared content rows align descriptions when a neighbouring title wraps. -->
		<ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4 xl:gap-6">
			{#each services as service (service ?? 'pending-service')}
				<li
					class="flex min-w-0 flex-col rounded-sm border border-rti-border-subtle bg-rti-surface p-6 wrap-anywhere sm:row-span-3 sm:grid sm:grid-rows-subgrid sm:gap-y-0 sm:p-7 lg:p-5 xl:p-7"
				>
					<p class="mb-6 text-xs font-semibold tracking-widest text-rti-text-secondary">
						KEHITYSVERSIO
					</p>
					<h3
						class="text-xl leading-snug font-bold wrap-break-word sm:text-2xl lg:text-xl xl:text-2xl"
					>
						{service ?? 'Palvelu vahvistamatta'}
					</h3>
					<p class="mt-3 leading-relaxed text-rti-text-secondary">
						{service === null
							? 'Neljäs palvelu ja sen kuvaus odottavat vahvistusta.'
							: 'Palvelukuvaus odottaa hyväksyntää.'}
					</p>
				</li>
			{/each}
		</ul>
	</div>
</section>
