<section class="bg-rti-background pt-6 pb-8 sm:pt-8 sm:pb-10" aria-labelledby="page-title">
	<div class="content-width">
		<div
			class="services-hero relative isolate overflow-hidden rounded-lg bg-rti-dark text-rti-text-inverse"
		>
			<picture class="absolute inset-0 -z-2 block">
				<source
					media="(max-width: 39.999rem)"
					type="image/avif"
					srcset="/images/hero/palvelut-hero-mobile.avif"
					width="600"
					height="350"
				/>
				<source
					media="(max-width: 39.999rem)"
					type="image/webp"
					srcset="/images/hero/palvelut-hero-mobile.webp"
					width="600"
					height="350"
				/>
				<source
					media="(max-width: 39.999rem)"
					type="image/jpeg"
					srcset="/images/hero/palvelut-hero-mobile.jpg"
					width="600"
					height="350"
				/>
				<source type="image/avif" srcset="/images/hero/palvelut-hero-desktop.avif" />
				<source type="image/webp" srcset="/images/hero/palvelut-hero-desktop.webp" />
				<img
					class="h-full w-full object-cover object-center sm:object-[center_42%]"
					src="/images/hero/palvelut-hero-desktop.jpg"
					alt=""
					width="1300"
					height="585"
					fetchpriority="high"
				/>
			</picture>
			<div
				class="relative flex min-h-62.5 items-center px-5 py-7 sm:min-h-70 sm:px-8 sm:py-8 lg:min-h-80 lg:px-12"
			>
				<div class="max-w-125">
					<p class="text-xs font-semibold tracking-[0.14em] sm:text-sm">PALVELUT</p>
					<h1
						id="page-title"
						class="mt-2 font-serif text-3xl leading-tight font-bold text-balance sm:text-4xl lg:text-5xl"
					>
						Rakennuspalvelut
					</h1>
					<div class="mt-4 h-0.5 w-10 bg-rti-accent sm:mt-5" aria-hidden="true"></div>
					<p class="mt-4 max-w-[30ch] text-sm leading-relaxed sm:max-w-[50ch] sm:text-base">
						Rakentamista, remontteja ja korjauksia sekä terasseja ja ulkorakennuksia.
					</p>
				</div>
			</div>
		</div>
		<p id="service-draft-note" class="mt-4 text-sm leading-relaxed text-rti-text-secondary">
			Kehitysversio: palvelujen kuvaukset ja listaukset odottavat Mikon vahvistusta.
		</p>
	</div>
</section>

<style>
	.services-hero::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background: linear-gradient(90deg, rgb(0 0 0 / 82%), rgb(0 0 0 / 64%) 58%, rgb(0 0 0 / 10%));
	}

	@media (min-width: 40rem) {
		.services-hero::before {
			background: linear-gradient(
				90deg,
				rgb(0 0 0 / 78%),
				rgb(0 0 0 / 55%) 44%,
				rgb(0 0 0 / 8%) 76%
			);
		}
	}
</style>
