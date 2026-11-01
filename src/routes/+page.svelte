<script lang="ts">
	import Hero from '#lib/components/home/Hero.svelte';
	import ServicesPreview from '#lib/components/home/ServicesPreview.svelte';
	import ReferencesPreview from '#lib/components/home/ReferencesPreview.svelte';
	import AboutPreview from '#lib/components/home/AboutPreview.svelte';
</script>

<svelte:head>
	<!-- Development content: remove only after publication blockers and owner review are resolved. -->
	<meta name="robots" content="noindex, nofollow" />
	<title>Rakennustyö Immonen – remontit ja rakennustyöt Kotkan seudulla</title>
	<meta
		name="description"
		content="Remontit ja rakennustyöt Kotkan seudulla – luotettavasti ja ammattitaidolla. Rakennustyö Immonen."
	/>
</svelte:head>

<main class="bg-rti-background" id="main" tabindex="-1">
	<Hero />
	<ServicesPreview />
	<ReferencesPreview />
	<AboutPreview />
</main>
