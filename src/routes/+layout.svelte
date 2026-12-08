<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';
	import { productionOrigin } from '#lib/site.ts';
	import ErrorLayout from '#lib/components/layout/ErrorLayout.svelte';
	import SiteHeader from '#lib/components/layout/SiteHeader.svelte';
	import SiteFooter from '#lib/components/layout/SiteFooter.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	{#if !page.error}
		<link rel="canonical" href={`${productionOrigin}${page.url.pathname}`} />
	{/if}
</svelte:head>

{#if page.error}
	<ErrorLayout>
		{@render children()}
	</ErrorLayout>
{:else}
	<div class="flex min-h-dvh flex-col">
		<SiteHeader />
		<div class="flex-1">
			{@render children()}
		</div>
		<SiteFooter />
	</div>
{/if}
