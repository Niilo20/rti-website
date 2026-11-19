<script lang="ts">
	import Hero from '#lib/components/home/Hero.svelte';
	import ServicesPreview from '#lib/components/home/ServicesPreview.svelte';
	import ReferencesPreview from '#lib/components/home/ReferencesPreview.svelte';
	import TestimonialsPreview from '#lib/components/home/TestimonialsPreview.svelte';
	import ContactInvitation from '#lib/components/shared/ContactInvitation.svelte';
</script>

<svelte:head>
	<!-- Development content: remove noindex only after publication approval and resolution of blockers. -->
	<meta name="robots" content="noindex" />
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
	<TestimonialsPreview />
	<ContactInvitation alternate />
</main>
