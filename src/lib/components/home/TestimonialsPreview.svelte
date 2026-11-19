<script lang="ts">
	// Fictional review examples. Replace with genuine, approved feedback and publication
	// permission, or remove this section before public launch.
	const exampleQuotes = [
		'Työ valmistui sovitussa aikataulussa, ja yhteydenpito sujui hyvin koko remontin ajan.',
		'Työn etenemisestä oli helppo sopia, ja lopputulos vastasi odotuksia.'
	] as const;
</script>

<section class="mx-auto max-w-[2400px] py-10 sm:py-12" aria-labelledby="testimonials-heading">
	<div class="content-width">
		<div class="mb-8 text-center">
			<p class="font-sans text-sm font-semibold tracking-[0.14em] text-rti-accent">
				ASIAKKAIDEN KOKEMUKSIA
			</p>
			<h2 id="testimonials-heading" class="mt-2 text-3xl leading-tight font-bold sm:text-4xl">
				Mitä asiakkaat kertovat
			</h2>
			<div class="mx-auto my-4 h-0.5 w-10 bg-rti-accent" aria-hidden="true"></div>
		</div>
		<div class="grid gap-5 md:grid-cols-2">
			{#each exampleQuotes as quote (quote)}
				<blockquote
					class="min-w-0 rounded-lg border border-rti-border-subtle/50 bg-rti-surface p-6 sm:p-8"
				>
					<span
						class="block font-serif text-5xl leading-none text-rti-accent sm:text-6xl"
						aria-hidden="true">“</span
					>
					<p
						class="mt-3 text-left font-serif text-lg leading-relaxed wrap-anywhere italic sm:text-xl"
					>
						{quote}
					</p>
				</blockquote>
			{/each}
		</div>
		<p class="mt-6 text-center text-sm leading-relaxed text-rti-text-secondary">
			Esimerkkipalautteita – eivät oikeita asiakasarvioita.
		</p>
	</div>
</section>
