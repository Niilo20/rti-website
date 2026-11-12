<script lang="ts">
	import { resolve } from '$app/paths';
	// Owner-requested Stitch development copy; every category and claim awaits Mikko's approval.
	const services = [
		{
			title: 'Rakentaminen',
			id: 'rakentaminen',
			description: 'Uudisrakennukset, lisärakennukset ja rakennustyöt.'
		},
		{
			title: 'Remontit',
			id: 'remontit',
			description: 'Keittiöt, kylpyhuoneet, sisätilat ja pintaremontit.'
		},
		{
			title: 'Korjaukset',
			id: 'korjaukset',
			description: 'Vahinkokorjaukset, huollot ja pienet tai suuret korjaukset.'
		},
		{
			title: 'Terassit ja ulkorakennukset',
			id: 'terassit-ja-ulkorakennukset',
			description: 'Terassit, aidat ja piharakenteet.'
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
				Rakennuspalvelut vuodesta 2000
			</h2>
			<div class="my-5 h-0.5 w-10 bg-rti-accent sm:my-6" aria-hidden="true"></div>
			<p class="max-w-xl leading-relaxed text-rti-text-secondary">
				Teen kaikenkokoisia rakennus- ja remonttitöitä koteihin, mökeille sekä yrityksille.
			</p>
		</div>
		<ul class="grid gap-5 self-start sm:grid-cols-2 lg:gap-4 2xl:grid-cols-4">
			{#each services as service (service.title)}
				<li class="min-w-0">
					<a
						href={resolve(`/palvelut#${service.id}`)}
						class="group flex h-full min-w-0 flex-col rounded-lg border border-rti-border-subtle/50 bg-rti-surface p-5 wrap-anywhere shadow-md hover:shadow-md/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rti-accent motion-safe:transition-[transform,box-shadow] motion-safe:duration-400 motion-safe:hover:-translate-y-0.5"
					>
						<img
							src="/brand/rti-logo-symboli.svg"
							alt=""
							class="mb-5 size-9 shrink-0 translate-x-0.5 object-contain"
							aria-hidden="true"
						/>
						<h3 class="text-xl leading-snug font-bold wrap-break-word 2xl:text-[1.375rem]">
							{service.title}
						</h3>
						<p class="mt-2 leading-relaxed text-rti-text-secondary">
							{service.description}
						</p>
						<span
							class="mt-auto flex items-center gap-2 pt-6 text-xs font-semibold tracking-wide text-rti-accent group-hover:font-bold group-focus-visible:font-bold motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-in-out motion-safe:group-hover:transform-[translateX(6px)] motion-safe:group-focus-visible:transform-[translateX(6px)]"
						>
							LUE LISÄÄ
							<svg
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2.5"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
							>
								<path d="M18 8L22 12L18 16" />
								<path d="M2 12h20" />
							</svg>
						</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>
