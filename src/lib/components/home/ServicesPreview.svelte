<script lang="ts">
	// Provisional categories require client confirmation. Replace null only after approval.
	const services = ['Remontit', 'Rakentaminen', 'Terassit', null] as const;
</script>

<section
	class="mx-auto max-w-[2400px] py-12 sm:py-16 lg:py-20"
	aria-labelledby="services-heading"
	aria-describedby="services-status"
>
	<div class="content-width grid gap-8 sm:gap-10 2xl:grid-cols-[17.5rem_minmax(0,1fr)]">
		<div class="min-w-0">
			<p class="mb-3 text-xs font-semibold tracking-[0.2em] text-rti-text-secondary">PALVELUT</p>
			<h2
				id="services-heading"
				class="max-w-xl text-3xl leading-tight font-bold text-balance sm:text-4xl"
			>
				Huolellista työtä, joka kestää.
			</h2>
			<div class="my-5 h-0.5 w-10 bg-rti-accent sm:my-6" aria-hidden="true"></div>
			<p class="max-w-xl leading-relaxed text-rti-text-secondary">
				Palvelujen nimet ja kuvaukset vahvistetaan asiakkaan kanssa.
			</p>
			<p id="services-status" class="mt-4 max-w-xl text-sm leading-relaxed text-rti-text-secondary">
				Kehitysversio: otsikko on luonnos. Neljäs palvelu on vielä avoin.
			</p>
		</div>
		<!-- Shared content rows keep descriptions aligned when neighbouring titles wrap. -->
		<ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
			{#each services as service (service ?? 'pending-service')}
				<li
					class="min-w-0 rounded-sm border border-rti-border-subtle bg-rti-surface p-6 wrap-anywhere sm:row-span-3 sm:grid sm:grid-rows-subgrid sm:gap-y-0 sm:p-7 lg:p-5 2xl:p-6"
				>
					<svg
						class="mb-7 size-10 text-rti-accent sm:mb-8"
						viewBox="0 0 40 40"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
						focusable="false"
					>
						{#if service === 'Remontit'}
							<path d="m5 18 15-13 15 13M9 15v20h22V15M16 35V22h8v13" />
						{:else if service === 'Rakentaminen'}
							<path d="m4 21 16-16 16 16M20 5v30M8 35h24M10 35l10-16 10 16" />
						{:else if service === 'Terassit'}
							<path d="M5 16h30M5 29h30M8 10v25M16 10v25M24 10v25M32 10v25M5 10h30" />
						{:else}
							<!-- A neutral plan sheet leaves the unconfirmed category undefined. -->
							<path d="M10 5h14l6 6v24H10ZM24 5v7h6M16 20h8M16 26h5" />
						{/if}
					</svg>
					<h3 class="text-xl leading-snug font-bold wrap-break-word 2xl:text-[1.375rem]">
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
