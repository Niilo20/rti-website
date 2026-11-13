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
	let isSliding = $state(false);
	let frontWindow = $state(0);
	let fadeFront = $state(false);
	// Adjacent four-image windows overlap one column; the outside column peeks past the inset.
	let lastStart = $derived(Math.max(0, reference.images.length - 4));
	let windows = $derived.by(() => {
		const positions = [0];
		for (let position = 2; position < lastStart; position += 2) positions.push(position);
		if (lastStart > 0) positions.push(lastStart);
		return positions;
	});
	let activeWindow = $derived(windows.indexOf(start));

	function navigate(direction: -1 | 1) {
		const nextWindow = Math.min(windows.length - 1, Math.max(0, activeWindow + direction));
		if (nextWindow === activeWindow) return;
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		frontWindow = activeWindow;
		isSliding = !reducedMotion;
		fadeFront = !reducedMotion && Math.abs(windows[nextWindow] - start) === 1;
		start = windows[nextWindow];
		if (reducedMotion) frontWindow = nextWindow;
	}
</script>

<div class="min-w-0 lg:order-1" role="group" aria-label="Kohteen kuvat: {reference.title}">
	<div
		class="gallery-viewport overflow-hidden"
		class:fade-left={start > 0}
		class:fade-right={start < lastStart}
	>
		<div
			class="flex w-[calc(100%-3rem)] transition-transform duration-200 ease-in-out motion-reduce:transition-none"
			style:transform={`translateX(calc(1.5rem - ${activeWindow * 50}% - ${activeWindow * 0.125}rem))`}
			ontransitionend={(event) => {
				if (event.target === event.currentTarget && event.propertyName === 'transform') {
					frontWindow = activeWindow;
					isSliding = false;
					fadeFront = false;
				}
			}}
		>
			{#each windows as windowStart, windowIndex (windowStart)}
				{@const images = reference.images.slice(windowStart, windowStart + 4)}
				<div
					class="relative mr-[calc(-50%+0.125rem)] grid w-full shrink-0 grid-cols-2 gap-3 transition-opacity duration-200 ease-in-out motion-reduce:transition-none sm:gap-4"
					class:z-20={windowIndex === frontWindow}
					class:z-10={windowIndex !== frontWindow && Math.abs(windowIndex - frontWindow) === 1}
					class:opacity-0={fadeFront && windowIndex === frontWindow}
					class:pointer-events-none={windowStart !== start || isSliding}
					inert={windowStart !== start || isSliding}
					aria-hidden={windowStart !== start || isSliding}
				>
					{#each images as image, slot (image.thumbnail)}
						<button
							type="button"
							tabindex={windowStart === start && !isSliding ? 0 : -1}
							onclick={(event) => onOpen(reference, windowStart + slot, event.currentTarget)}
							aria-label="Avaa kuva {windowStart + slot + 1}/{reference.images.length}: {image.alt}"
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
					{#each [0, 1, 2, 3].slice(images.length) as slot (slot)}
						<div class="aspect-[4/3]" aria-hidden="true"></div>
					{/each}
				</div>
			{/each}
		</div>
	</div>
	{#if reference.images.length > 4}
		<div class="mt-3 flex justify-between gap-4 sm:mt-4">
			<button
				type="button"
				onclick={() => navigate(-1)}
				disabled={start === 0}
				aria-label="Edelliset kohteen kuvat"
				class="group flex min-h-11 min-w-11 items-center justify-center rounded-md border border-transparent text-rti-accent transition-colors duration-200 ease-in-out focus-visible:outline-3 focus-visible:outline-rti-accent enabled:hover:border-rti-accent disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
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
					class="motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-in-out motion-safe:group-enabled:group-hover:scale-120"
				>
					<path d="m15 18-6-6 6-6" />
				</svg>
			</button>
			<button
				type="button"
				onclick={() => navigate(1)}
				disabled={start === lastStart}
				aria-label="Seuraavat kohteen kuvat"
				class="group flex min-h-11 min-w-11 items-center justify-center rounded-md border border-transparent text-rti-accent transition-colors duration-200 ease-in-out focus-visible:outline-3 focus-visible:outline-rti-accent enabled:hover:border-rti-accent disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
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
					class="motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-in-out motion-safe:group-enabled:group-hover:scale-120"
				>
					<path d="m9 18 6-6-6-6" />
				</svg>
			</button>
		</div>
	{/if}
</div>

<style>
	.gallery-viewport {
		--fade-left: 0px;
		--fade-right: 0px;
	}

	.gallery-viewport.fade-left,
	.gallery-viewport.fade-right {
		mask-image: linear-gradient(
			to right,
			transparent 0,
			black var(--fade-left),
			black calc(100% - var(--fade-right)),
			transparent 100%
		);
	}

	.gallery-viewport.fade-left {
		--fade-left: 16px;
	}

	.gallery-viewport.fade-right {
		--fade-right: 16px;
	}
</style>
