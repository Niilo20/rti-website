<div class="bg-rti-hero-frame">
	<section
		class="services-hero relative isolate mx-auto w-full max-w-[2400px] bg-rti-dark text-rti-text-inverse"
		aria-labelledby="page-title"
	>
		<picture class="absolute inset-0 -z-2">
			<source
				media="(max-width: 39.999rem)"
				type="image/avif"
				srcset="/images/hero/palvelut-hero-mobile.avif"
				width="600"
				height="450"
			/>
			<source
				media="(max-width: 39.999rem)"
				type="image/webp"
				srcset="/images/hero/palvelut-hero-mobile.webp"
				width="600"
				height="450"
			/>
			<source
				media="(max-width: 39.999rem)"
				type="image/jpeg"
				srcset="/images/hero/palvelut-hero-mobile.jpg"
				width="600"
				height="450"
			/>
			<source type="image/avif" srcset="/images/hero/palvelut-hero-desktop.avif" />
			<source type="image/webp" srcset="/images/hero/palvelut-hero-desktop.webp" />
			<img
				class="h-full w-full object-cover object-[55%_center]"
				src="/images/hero/palvelut-hero-desktop.jpg"
				alt=""
				width="1600"
				height="550"
				fetchpriority="high"
			/>
		</picture>
		<div
			class="content-width flex min-h-[clamp(300px,80vw,360px)] items-end pt-10 pb-8 sm:min-h-90 sm:pt-12 sm:pb-10 lg:min-h-[clamp(360px,32vw,520px)] lg:items-center lg:py-14"
		>
			<div class="w-full lg:max-w-165">
				<p class="text-xs font-semibold tracking-[0.14em] sm:text-sm">PALVELUT</p>
				<h1
					id="page-title"
					class="mt-1 font-serif text-[clamp(28px,7.7vw,40px)] leading-[1.2] font-bold tracking-tight sm:mt-2 sm:text-[clamp(40px,5.5vw,56px)] lg:text-[clamp(48px,4vw,60px)] lg:leading-[1.12]"
				>
					Rakennuspalvelut
				</h1>
				<div
					class="mt-4 mb-4 h-0.75 w-12 bg-rti-accent sm:my-5 sm:w-16 lg:h-1 lg:w-14"
					aria-hidden="true"
				></div>
				<p class="max-w-[35ch] text-sm leading-[1.65] sm:max-w-[55ch] sm:text-lg lg:text-xl">
					Rakentamista, remontteja ja korjauksia sekä terasseja ja ulkorakennuksia.
				</p>
			</div>
		</div>
	</section>
</div>

<style>
	.services-hero::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background: linear-gradient(to bottom, rgb(0 0 0 / 40%), rgb(0 0 0 / 45%) 45%);
	}
	@media (min-width: 64rem) {
		.services-hero::before {
			background: linear-gradient(90deg, rgb(0 0 0 / 65%), rgb(0 0 0 / 45%) 45%, rgb(0 0 0 / 8%));
		}
	}
</style>
