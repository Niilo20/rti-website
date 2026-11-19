<script lang="ts">
	import { contactEmail, contactPhone } from '#lib/contact.ts';
</script>

<section
	class="content-width bg-rti-background py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
	aria-labelledby="contact-heading"
>
	<div class="max-w-3xl">
		<p class="mb-4 text-sm leading-relaxed text-rti-text-secondary">
			Väliaikainen esittelyteksti – odottaa Mikon hyväksyntää.
		</p>
		<h1 id="contact-heading" class="font-serif text-3xl leading-tight font-bold sm:text-4xl">
			Ota yhteyttä
		</h1>
		<p class="mt-6 text-base leading-relaxed text-rti-text-secondary sm:text-lg">
			Onko sinulla rakennus- tai remonttiprojekti mielessä? Ota yhteyttä, niin jutellaan lisää.
		</p>

		<div
			class="mt-10 space-y-2 text-base leading-relaxed text-rti-text-secondary sm:mt-12 sm:text-lg"
		>
			<p class="font-semibold text-rti-text-primary">Mikko Immonen</p>
			<p>Rakennustyö Immonen</p>
			<p class="pt-2 text-sm sm:text-base">
				Puhelin:
				<a
					href={`tel:${contactPhone.number}`}
					class="underline decoration-rti-border-subtle underline-offset-4 hover:text-rti-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rti-accent"
				>
					{contactPhone.display}
				</a>
			</p>
			<p class="mt-2 text-sm sm:text-base">
				Sähköposti:
				<a
					href={`mailto:${contactEmail.address}`}
					class="underline decoration-rti-border-subtle underline-offset-4 hover:text-rti-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rti-accent"
				>
					{contactEmail.address}
				</a>
			</p>
		</div>
	</div>
</section>
