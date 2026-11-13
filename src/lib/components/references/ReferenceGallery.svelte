<script lang="ts">
	import type { Reference } from '#lib/utils/references.ts';

	let {
		reference,
		onOpen
	}: {
		reference: Reference;
		onOpen: (reference: Reference, index: number, trigger: HTMLButtonElement) => void;
	} = $props();

	let start = $state(0);
	let lastStart = $derived(Math.max(0, reference.images.length - 4));
	let visibleImages = $derived(reference.images.slice(start, start + 4));
</script>

<div class="min-w-0 lg:order-1" role="group" aria-label="Kohteen kuvat: {reference.title}">
	<div class="grid grid-cols-2 gap-3 sm:gap-4">
		{#each visibleImages as image, slot (image.thumbnail)}
			<button
				type="button"
				onclick={(event) => onOpen(reference, start + slot, event.currentTarget)}
				aria-label="Avaa kuva {start + slot + 1}/{reference.images.length}: {image.alt}"
				class="block min-w-0 cursor-pointer rounded-lg hover:opacity-85 focus-visible:outline-rti-accent"
			>
				<img
					src={image.thumbnail}
					alt={image.alt}
					width="400"
					height="300"
					loading="lazy"
					decoding="async"
					class="block aspect-[4/3] w-full rounded-lg bg-rti-background object-cover shadow-sm/30"
				/>
			</button>
		{/each}
		{#each [0, 1, 2, 3].slice(visibleImages.length) as slot (slot)}
			<div class="aspect-[4/3]" aria-hidden="true"></div>
		{/each}
	</div>
	{#if reference.images.length > 4}
		<div class="mt-3 flex justify-between gap-4 sm:mt-4">
			<button
				type="button"
				onclick={() => (start = Math.max(0, start - 2))}
				disabled={start === 0}
				aria-label="Edelliset kohteen kuvat"
				class="flex min-h-11 min-w-11 items-center justify-center rounded-md border border-transparent text-rti-accent transition-colors duration-200 ease-in-out focus-visible:outline-3 focus-visible:outline-rti-accent enabled:hover:border-rti-accent disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
			>
				<svg
					aria-hidden="true"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="m15 18-6-6 6-6" />
				</svg>
			</button>
			<button
				type="button"
				onclick={() => (start = Math.min(lastStart, start + 2))}
				disabled={start === lastStart}
				aria-label="Seuraavat kohteen kuvat"
				class="flex min-h-11 min-w-11 items-center justify-center rounded-md border border-transparent text-rti-accent transition-colors duration-200 ease-in-out focus-visible:outline-3 focus-visible:outline-rti-accent enabled:hover:border-rti-accent disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
			>
				<svg
					aria-hidden="true"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="m9 18 6-6-6-6" />
				</svg>
			</button>
		</div>
	{/if}
</div>
