<script lang="ts">
	let { alternate = false }: { alternate?: boolean } = $props();
</script>

<section
	class="py-12 sm:py-16 lg:py-14"
	class:bg-rti-background={!alternate}
	class:bg-rti-surface-alt={alternate}
	aria-labelledby="contact-invitation"
>
	<div class="content-width">
		<div class="max-w-2xl">
			<p class="text-sm font-semibold tracking-[0.14em] text-rti-accent">SEURAAVA ASKEL</p>
			<h2
				id="contact-invitation"
				class="mt-2 font-serif text-3xl leading-tight font-bold text-balance sm:text-4xl"
			>
				Keskustellaan tarpeestasi
			</h2>
			<div class="my-4 h-0.5 w-10 bg-rti-accent" aria-hidden="true"></div>
			<p class="leading-relaxed text-rti-text-secondary">
				Ota yhteyttä, kun haluat kertoa suunnitteilla olevasta työstäsi.
			</p>
			<p class="mt-4 text-sm leading-relaxed text-rti-text-secondary">
				Yhteystiedot lisätään, kun ne on vahvistettu.
			</p>
		</div>
	</div>
</section>
