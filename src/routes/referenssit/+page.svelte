<script lang="ts">
	import ReferencesHero from '#lib/components/references/ReferencesHero.svelte';
	import ReferenceSections from '#lib/components/references/ReferenceSections.svelte';
</script>

<svelte:head>
	<meta name="robots" content="noindex" />
	<title>Referenssit – Rakennustyö Immonen</title>
	<meta
		name="description"
		content="Rakennustyö Immosen kohdekuvat ja tarkemmat tiedot odottavat vahvistusta."
	/>
</svelte:head>

<main id="main" tabindex="-1">
	<ReferencesHero />
	<ReferenceSections />
</main>
