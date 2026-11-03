<script lang="ts">
	const services = [
		{
			number: '01',
			title: 'Remontit',
			description: 'Keittiöt, kylpyhuoneet, sisätilat ja pintaremontit.',
			surface: 'bg-rti-surface'
		},
		{
			number: '02',
			title: 'Rakentaminen',
			description: 'Uudisrakennukset, lisärakennukset ja rakennustyöt.',
			surface: 'bg-rti-surface-alt'
		},
		{
			number: '03',
			title: 'Korjaukset',
			description: 'Vahinkokorjaukset, huollot ja pienet tai suuret korjaukset.',
			surface: 'bg-rti-surface'
		},
		{
			number: '04',
			title: 'Terassit & pihatyöt',
			description: 'Terassit, aidat ja piharakenteet.',
			surface: 'bg-rti-surface-alt'
		}
	] as const;
</script>

{#each services as service (service.number)}
	<section
		class="{service.surface} py-14 sm:py-16 lg:py-20"
		aria-labelledby="service-{service.number}"
	>
		<div class="content-width">
			<div
				class="grid gap-5 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[8rem_minmax(0,42rem)] lg:gap-12"
			>
				<p class="font-serif text-2xl leading-none text-rti-accent" aria-hidden="true">
					{service.number}
				</p>
				<div>
					<h2
						id="service-{service.number}"
						class="text-3xl leading-tight font-bold text-balance sm:text-4xl"
					>
						{service.title}
					</h2>
					<div class="my-5 h-0.5 w-10 bg-rti-accent" aria-hidden="true"></div>
					<p class="max-w-2xl text-base leading-relaxed text-rti-text-secondary sm:text-lg">
						{service.description}
					</p>
				</div>
			</div>
		</div>
	</section>
{/each}
