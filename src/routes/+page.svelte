<script lang="ts">
	import Header from '#lib/components/Header.svelte';
	import { contactPhone } from '#lib/contact.ts';
</script>

<svelte:head>
	<title>Rakennustyö Immonen – remontit ja rakennustyöt Kotkan seudulla</title>
	<meta
		name="description"
		content="Remontit ja rakennustyöt Kotkan seudulla – luotettavasti ja ammattitaidolla. Rakennustyö Immonen."
	/>
</svelte:head>

<Header />
<main id="main" tabindex="-1">
	<section class="hero composition-width" aria-labelledby="hero-heading">
		<picture>
			<source
				media="(max-width: 39.999rem)"
				type="image/avif"
				srcset="/images/hero/terassi-ilta-mobile.avif"
				width="720"
				height="720"
			/>
			<source
				media="(max-width: 39.999rem)"
				type="image/webp"
				srcset="/images/hero/terassi-ilta-mobile.webp"
				width="720"
				height="720"
			/>
			<source
				media="(max-width: 39.999rem)"
				type="image/jpeg"
				srcset="/images/hero/terassi-ilta-mobile.jpg"
				width="720"
				height="720"
			/>
			<source type="image/avif" srcset="/images/hero/terassi-ilta-desktop.avif" />
			<source type="image/webp" srcset="/images/hero/terassi-ilta-desktop.webp" />
			<img
				src="/images/hero/terassi-ilta-desktop.jpg"
				alt=""
				width="1600"
				height="720"
				fetchpriority="high"
			/>
		</picture>
		<div class="hero-inner content-width">
			<div class="hero-copy">
				<h1 id="hero-heading">Rakennetaan parempaa arkiympäristöä.</h1>
				<div class="hero-rule" aria-hidden="true"></div>
				<p>Remontit ja rakennustyöt Kotkan seudulla – luotettavasti ja ammattitaidolla.</p>
				<a
					class="call-action"
					href={`tel:${contactPhone.number}`}
					aria-describedby="temporary-contact"
				>
					<svg
						width="20"
						height="20"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.8"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
						><path
							d="m5 3 4 1 1 5-3 2a15 15 0 0 0 6 6l2-3 5 1 1 4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z"
						/></svg
					>
					SOITA MIKOLLE
				</a>
				<span id="temporary-contact" class="sr-only"
					>Väliaikainen puhelinnumero. Vaihdettava ennen julkaisua.</span
				>
			</div>
		</div>
	</section>
</main>

<style>
	main {
		background: var(--color-rti-dark);
	}
	.hero {
		position: relative;
		isolation: isolate;
		color: var(--color-rti-text-inverse);
		background: var(--color-rti-dark);
	}
	picture {
		position: absolute;
		inset: 0;
		z-index: -2;
	}
	picture img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 55% center;
	}
	.hero::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background: linear-gradient(
			to bottom,
			color-mix(in srgb, var(--color-rti-dark) 8%, transparent),
			color-mix(in srgb, var(--color-rti-dark) 65%, transparent) 55%,
			var(--color-rti-dark)
		);
	}
	.hero-inner {
		display: flex;
		align-items: flex-end;
		/* Preferred square, with a 400px floor; content can expand at text zoom. */
		min-height: max(100vw, 400px);
		padding-block: 48px 40px;
	}
	.hero-copy {
		width: 100%;
	}
	h1 {
		max-width: 20ch;
		font-size: clamp(27px, 7.7vw, 40px);
		font-weight: 700;
		line-height: 1.2;
		letter-spacing: -0.025em;
		overflow-wrap: break-word;
	}
	.hero-rule {
		width: 48px;
		height: 3px;
		background: var(--color-rti-accent);
		margin-block: 18px 16px;
	}
	.hero-copy p {
		max-width: 56ch;
		font-size: 14px;
		line-height: 1.65;
	}
	.call-action {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 12px;
		min-height: 48px;
		margin-top: 28px;
		padding: 14px 24px;
		border-radius: 4px;
		background: var(--color-rti-accent);
		font-size: 14px;
		line-height: 1.4;
		font-weight: 600;
		letter-spacing: 0.04em;
	}
	.call-action:hover {
		background: var(--color-rti-accent-hover);
	}
	.call-action:active {
		background: var(--color-rti-accent-active);
	}
	@media (min-width: 40rem) {
		.hero-inner {
			min-height: 580px;
			padding-block: 64px 56px;
		}
		h1 {
			font-size: clamp(40px, 5.5vw, 60px);
			max-width: 23ch;
		}
		.hero-copy p {
			font-size: 18px;
		}
		.hero-rule {
			margin-block: 24px;
			width: 64px;
		}
		.call-action {
			margin-top: 32px;
			padding-inline: 28px;
			min-height: 52px;
		}
		.hero::before {
			background:
				linear-gradient(
					90deg,
					color-mix(in srgb, var(--color-rti-dark) 78%, transparent),
					color-mix(in srgb, var(--color-rti-dark) 20%, transparent)
				),
				linear-gradient(0deg, var(--color-rti-dark), transparent 90%);
		}
	}
	@media (min-width: 64rem) {
		.hero-inner {
			min-height: clamp(600px, 51.56vw, 760px);
			align-items: center;
			padding-block: 72px;
		}
		.hero-copy {
			max-width: 660px;
		}
		h1 {
			max-width: 15ch;
			font-size: clamp(52px, 4.5vw, 68px);
			line-height: 1.12;
		}
		.hero-copy p {
			max-width: 55ch;
			font-size: 20px;
		}
		.hero-rule {
			width: 56px;
			height: 4px;
			margin-block: 24px;
		}
		.call-action {
			margin-top: 36px;
			min-height: 48px;
		}
		.hero::before {
			background: linear-gradient(
				90deg,
				color-mix(in srgb, var(--color-rti-dark) 80%, transparent),
				color-mix(in srgb, var(--color-rti-dark) 45%, transparent) 45%,
				color-mix(in srgb, var(--color-rti-dark) 8%, transparent)
			);
		}
	}
</style>
