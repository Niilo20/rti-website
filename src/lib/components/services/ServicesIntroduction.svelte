<section class="bg-rti-background pb-8 sm:pb-10" aria-labelledby="page-title">
	<div
		class="services-hero relative isolate mx-auto grid w-full max-w-[1440px] bg-rti-dark text-rti-text-inverse"
	>
		<picture class="col-start-1 row-start-1 block min-w-0">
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
				class="block h-auto w-full"
				src="/images/hero/palvelut-hero-desktop.jpg"
				alt=""
				width="1300"
				height="585"
				fetchpriority="high"
			/>
		</picture>
		<div
			class="relative z-10 col-start-1 row-start-1 flex min-w-0 items-center px-4 py-3 sm:px-8 sm:py-8 lg:px-12"
		>
			<div class="max-w-125">
				<p class="text-[11px] font-semibold tracking-[0.14em] sm:text-sm">PALVELUT</p>
				<h1
					id="page-title"
					class="mt-1 font-serif text-[clamp(23px,7vw,32px)] leading-tight font-bold text-balance sm:mt-2 sm:text-4xl lg:text-5xl"
				>
					Rakennuspalvelut
				</h1>
				<div class="mt-2 h-0.5 w-10 bg-rti-accent sm:mt-5" aria-hidden="true"></div>
				<p
					class="mt-2 max-w-[25ch] text-xs leading-snug sm:mt-4 sm:max-w-[50ch] sm:text-base sm:leading-relaxed"
				>
					Rakentamista, remontteja ja korjauksia sekä terasseja ja ulkorakennuksia.
				</p>
			</div>
		</div>
	</div>
</section>

<style>
	.services-hero::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 1;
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
