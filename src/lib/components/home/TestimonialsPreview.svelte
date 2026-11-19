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
		<div class="mb-8">
			<p class="font-sans text-sm font-semibold tracking-[0.14em] text-rti-accent">
				ASIAKKAIDEN KOKEMUKSIA
			</p>
			<h2 id="testimonials-heading" class="mt-2 text-3xl leading-tight font-bold sm:text-4xl">
				Mitä asiakkaat kertovat
			</h2>
			<div class="my-5 h-0.5 w-10 bg-rti-accent sm:my-6" aria-hidden="true"></div>
			<p id="testimonials-disclaimer" class="leading-relaxed font-semibold text-rti-accent">
				Esimerkkipalautteita – eivät oikeita asiakasarvioita.
			</p>
		</div>
		<div class="grid gap-5 md:grid-cols-2" aria-describedby="testimonials-disclaimer">
			{#each exampleQuotes as quote (quote)}
				<blockquote
					class="min-w-0 rounded-lg border border-rti-border-subtle/50 bg-rti-surface p-6 sm:p-8"
				>
					<p class="font-serif text-lg leading-relaxed wrap-anywhere sm:text-xl">“{quote}”</p>
				</blockquote>
			{/each}
		</div>
	</div>
</section>
