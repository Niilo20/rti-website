<script lang="ts">
	// Owner-requested Stitch development copy; every category and claim awaits Mikko's approval.
	// Icons share a 24-unit grid, 1.5-unit stroke and approximately 20-unit optical bounds.
	const services = [
		{
			title: 'Remontit',
			description: 'Keittiöt, kylpyhuoneet, sisätilat ja pintaremontit.',
			icon: ['m3 10 9-7 9 7', 'M5 9v12h14V9', 'M9 21v-8h6v8'],
			iconColor: 'text-rti-olive'
		},
		{
			title: 'Rakentaminen',
			description: 'Uudisrakennukset, lisärakennukset ja rakennustyöt.',
			icon: ['m2 13 10-10 10 10', 'M12 3v18', 'M4 21h16', 'm5 21 7-12 7 12'],
			iconColor: 'text-rti-text-secondary'
		},
		{
			title: 'Korjaukset',
			description: 'Vahinkokorjaukset, huollot ja pienet tai suuret korjaukset.',
			icon: ['m13 3 8 8-3 3-2-2L6 22l-3-3L13 9l-3-3Z'],
			iconColor: 'text-rti-accent'
		},
		{
			title: 'Terassit & pihatyöt',
			description: 'Terassit, aidat ja piharakenteet.',
			image: '/icons/services/terassit-pihatyot.svg'
		}
	] as const;
</script>

<section
	class="mx-auto max-w-[2400px] py-12 sm:py-16 lg:py-20"
	aria-labelledby="services-heading"
	aria-describedby="services-status"
>
	<div class="content-width grid gap-8 sm:gap-10 lg:grid-cols-[20rem_minmax(0,1fr)]">
		<div class="min-w-0">
			<p class="mb-3 text-xs font-bold tracking-[0.2em] text-rti-accent">PALVELUT</p>
			<h2
				id="services-heading"
				class="max-w-xl text-3xl leading-tight font-bold text-balance sm:text-4xl"
			>
				Huolellista työtä, joka kestää.
			</h2>
			<div class="my-5 h-0.5 w-10 bg-rti-accent sm:my-6" aria-hidden="true"></div>
			<p class="max-w-xl leading-relaxed text-rti-text-secondary">
				Teen niin pienet kuin suuretkin rakennus- ja remonttityöt koteihin, mökeille ja yrityksille.
			</p>
			<p id="services-status" class="mt-4 max-w-xl text-sm leading-relaxed text-rti-text-secondary">
				Kehitysversio: palvelujen nimet ja kaikki tekstit ovat luonnoksia ja odottavat Mikon
				vahvistusta.
			</p>
		</div>
		<ul class="grid gap-5 self-start sm:grid-cols-2 lg:gap-4 2xl:grid-cols-4">
			{#each services as service (service.title)}
				<li class="min-w-0">
					<a
						href="#"
						onclick={(event) => event.preventDefault()}
						aria-label="Lue lisää palvelusta {service.title}"
						class="flex h-full min-w-0 flex-col rounded-lg border border-rti-border-subtle/50 bg-rti-surface p-6 wrap-anywhere shadow-md hover:shadow-md/20 motion-safe:transition-[transform,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5"
					>
						{#if 'image' in service}
							<img
								src={service.image}
								alt=""
								class="mb-5 size-14 shrink-0 object-contain"
								aria-hidden="true"
							/>
						{:else}
							<svg
								class="mb-5 size-9 shrink-0 {service.iconColor}"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="1.5"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
								focusable="false"
							>
								{#each service.icon as path (path)}
									<path d={path} />
								{/each}
							</svg>
						{/if}
						<h3 class="text-xl leading-snug font-bold wrap-break-word 2xl:text-[1.375rem]">
							{service.title}
						</h3>
						<p class="mt-2 leading-relaxed text-rti-text-secondary">
							{service.description}
						</p>
						<!-- Visual placeholder only; replace with an accessible link when a real destination exists. -->
						<span
							class="mt-auto flex items-center gap-2 pt-6 text-xs font-semibold tracking-wide text-rti-accent"
							aria-hidden="true"
						>
							LUE LISÄÄ <span class="text-base leading-none">→</span>
						</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>
