<script lang="ts">
	import PageMetadata from '#lib/components/shared/PageMetadata.svelte';
	import ReferencesHero from '#lib/components/references/ReferencesHero.svelte';
	import ReferenceSections from '#lib/components/references/ReferenceSections.svelte';
</script>

<svelte:head>
	<meta name="robots" content="noindex" />
</svelte:head>

<PageMetadata
	title="Referenssit – Rakennustyö Immonen"
	description="Rakennustyö Immosen kohdekuvat ja tarkemmat tiedot odottavat vahvistusta."
/>

<main id="main" tabindex="-1">
	<ReferencesHero />
	<ReferenceSections />
</main>
