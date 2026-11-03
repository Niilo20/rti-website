<script lang="ts">
	import ServiceSections from '#lib/components/services/ServiceSections.svelte';
</script>

<svelte:head>
	<meta name="robots" content="noindex" />
	<title>Palvelut – Rakennustyö Immonen</title>
</svelte:head>

<main id="main" tabindex="-1">
	<section class="bg-rti-background py-12 sm:py-16 lg:py-20" aria-labelledby="page-title">
		<div class="content-width">
			<p class="text-sm font-semibold tracking-[0.14em] text-rti-accent">PALVELUT</p>
			<h1 id="page-title" class="mt-2 text-4xl leading-tight font-bold sm:text-5xl">
				Rakennuspalvelut
			</h1>
			<p class="mt-4 max-w-2xl leading-relaxed text-rti-text-secondary">
				Palveluiden nimet ja kuvaukset ovat alustavaa sisältöä, joka odottaa Mikon vahvistusta.
				Sivulla olevat valokuvat ovat aiemmin esiteltyjä rakennuskohteita.
			</p>
		</div>
	</section>
	<ServiceSections />
</main>
