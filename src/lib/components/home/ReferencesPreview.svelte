<script lang="ts">
	// Reserved layout slots, not portfolio records. No unapproved originals are published.
	const referenceSlots = [1, 2, 3, 4] as const;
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
					Sisältö valmisteilla. Neljä esiteltävää kohdetta, niiden kuvat ja julkaistavat tiedot
					odottavat hyväksyntää.
				</p>
			</div>
			<ul class="grid gap-6 sm:grid-cols-2">
				{#each referenceSlots as slot (slot)}
					<li
						class="min-w-0 overflow-hidden rounded-sm border border-rti-border-subtle bg-rti-surface"
					>
						<div
							class="flex aspect-[4/3] items-center justify-center p-6 text-center text-sm leading-relaxed text-rti-text-secondary"
						>
							Hyväksytty kohdekuva puuttuu
						</div>
						<div class="bg-rti-olive p-5 text-rti-text-inverse sm:p-6">
							<h3 class="text-xl leading-snug font-bold">Kohdepaikka {slot}</h3>
							<p class="mt-2 text-sm leading-relaxed">
								Kohde ja julkaistavat tiedot vahvistamatta.
							</p>
						</div>
					</li>
				{/each}
			</ul>
		</div>
	</section>
</div>
