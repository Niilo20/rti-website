<script lang="ts">
	import ServicesIntroduction from '#lib/components/services/ServicesIntroduction.svelte';
	import ServiceSections from '#lib/components/services/ServiceSections.svelte';
	import ContactInvitation from '#lib/components/shared/ContactInvitation.svelte';
</script>

<svelte:head>
	<meta name="robots" content="noindex" />
	<title>Palvelut – Rakennustyö Immonen</title>
	<meta
		name="description"
		content="Rakennustyö Immosen palvelualueet: rakentaminen, remontit, korjaukset sekä terassit ja ulkorakennukset."
	/>
</svelte:head>

<main id="main" tabindex="-1">
	<ServicesIntroduction />
	<ServiceSections />
	<ContactInvitation />
</main>
