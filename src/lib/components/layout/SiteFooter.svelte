<script lang="ts">
	import { resolve } from '$app/paths';
	import { contactPhone } from '#lib/contact.ts';

	const pages = ['ETUSIVU', 'PALVELUT', 'REFERENSSIT', 'MIKKO', 'YHTEYS'];
</script>

<footer class="bg-rti-dark text-rti-text-inverse">
	<div class="mx-auto max-w-[2400px] py-12 sm:py-14 lg:py-16">
		<div class="content-width">
			<div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-12">
				<div class="min-w-0 wrap-anywhere">
					<a
						class="inline-grid min-h-11 content-center font-sans"
						href={resolve('/')}
						aria-label="Rakennustyö Immonen – etusivu"
					>
						<span
							class="text-[11px] leading-normal font-medium tracking-[0.12em] text-rti-surface-alt lg:text-[13px]"
							>RAKENNUSTYÖ</span
						>
						<span class="text-[21px] leading-[1.2] font-bold tracking-[0.04em] lg:text-[25px]"
							>IMMONEN</span
						>
					</a>
				</div>
				<nav class="min-w-0 wrap-anywhere" aria-label="Alatunnisteen navigaatio">
					<ul class="grid gap-1">
						{#each pages as page, i (page)}
							<li>
								<a
									class="inline-flex min-h-11 items-center text-sm font-semibold tracking-wide aria-disabled:cursor-default aria-disabled:text-rti-border-subtle aria-[current=page]:underline aria-[current=page]:decoration-rti-border-subtle aria-[current=page]:underline-offset-8"
									href={i === 0 ? resolve('/') : '#'}
									aria-current={i === 0 ? 'page' : undefined}
									aria-disabled={i !== 0 ? 'true' : undefined}
									aria-describedby={i !== 0 ? 'footer-navigation-note' : undefined}
									onclick={i !== 0 ? (event) => event.preventDefault() : undefined}>{page}</a
								>
							</li>
						{/each}
					</ul>
					<p id="footer-navigation-note" class="mt-3 text-sm leading-relaxed text-rti-surface-alt">
						Muut sivut ovat valmisteilla.
					</p>
				</nav>
				<div class="min-w-0 wrap-anywhere">
					<h2 class="font-sans text-sm font-semibold tracking-wide">YHTEYSTIEDOT</h2>
					<p class="mt-4 leading-relaxed">Puhelin: {contactPhone.display}</p>
					<p class="mt-3 max-w-prose text-sm leading-relaxed text-rti-surface-alt">
						Väliaikainen kehitysnumero. Vahvistettu puhelinnumero ja muut julkaistavat yhteystiedot
						puuttuvat.
					</p>
				</div>
			</div>
			<p
				class="mt-10 border-t border-rti-border-subtle/25 pt-6 text-sm leading-relaxed text-rti-surface-alt"
			>
				Rakennustyö Immonen · Sivusto on valmisteilla.
			</p>
		</div>
	</div>
</footer>
