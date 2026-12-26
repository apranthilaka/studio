<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	import { afterNavigate } from '$app/navigation';

	let container;

	afterNavigate(({ type }) => {
		// leave back/forward alone
		if (type !== 'popstate') {
			container?.scrollTo({ top: 0, behavior: 'instant' });
		}
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div
	class="bg-app m-auto flex h-screen w-full max-w-[1440px] flex-col items-center justify-start p-10 pt-0"
>
	<header class="flex h-20 w-full shrink-0 flex-row items-center justify-between text-sm">
		<div class="flex flex-row items-center gap-4">
			<div>
				<a class=" text-lg font-semibold text-neutral-950" href="/"> Monk Work Studio </a>
			</div>
		</div>

		<div class="flex flex-row items-center gap-5 text-base">
			<a target="_blank" class=" text-neutral-950" href="https://unsplash.com/@monkworkstudio">
				Unsplash
			</a>

			<a class=" text-neutral-950" href="/aboutus"> About </a>
			<!-- <a class=" text-neutral-950" href="/projects"> Projects </a> -->

			<a class=" text-neutral-950" href="/projects"> Contact </a>
		</div>
	</header>

	<main
		bind:this={container}
		class="no-scrollbar no-scrollbar flex h-screen min-h-0 w-full flex-col items-center justify-start overflow-x-hidden overflow-y-auto"
	>
		<div class="w-full">
			{@render children()}
		</div>
	</main>
</div>

<style>
	/* Hide scrollbar for Chrome, Safari, and Opera */
	.no-scrollbar::-webkit-scrollbar {
		display: none;
	}

	/* Hide scrollbar for IE, Edge, and Firefox */
	.no-scrollbar {
		-ms-overflow-style: none; /* IE and Edge */
		scrollbar-width: none; /* Firefox */
	}
</style>
