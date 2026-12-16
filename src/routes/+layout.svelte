<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div
	class="bg-app m-auto flex h-screen w-full flex-col items-center justify-center justify-start border border-red-500"
>
	<header
		class="flex h-17 w-full max-w-[1440px] shrink-0 flex-row items-center justify-between text-sm dark:border-zinc-800"
	>
		<div class="flex flex-row items-center gap-4">
			<div>
				<a class=" text-lg font-semibold text-slate-950" href="./"> Monk Work Studio </a>
			</div>
		</div>

		<div class="flex flex-row items-center gap-5">
			<a target="_blank" class=" cursor-not-allowed text-neutral-700" href="#"> About Us </a>
			<a class=" text-neutral-700" href="/projects"> Work </a>

			<a class=" text-neutral-700" href="/projects"> Contact </a>
		</div>
	</header>

	<main
		class="no-scrollbar no-scrollbar flex min-h-0 w-full flex-col items-center justify-start overflow-x-hidden overflow-y-auto pb-10"
	>
		<div class="w-full max-w-[1440px]">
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
