<script>
	import Heading from '#lib/components/Heading.svelte';
	import { fly } from 'svelte/transition';

	let isVisible = $state(false);

	$effect(() => {
		isVisible = true;
	});
</script>

<main class="h-full w-full flex-1">
	<div class="mb-10 flex h-auto w-full max-w-[1800px] items-center justify-start py-30">
		{#if isVisible}
			<div in:fly={{ y: 20, duration: 700 }}>
				<Heading
					heading="The Secret Life of Things"
					content="Industrial design, the art of helping objects tell their stories, has been a key part of Pentagram from the start. The legendary Sir Kenneth Grange, designer of the Anglepoise lamp and British Rail’s InterCity 125 train, was one of the firm’s five founders. That commitment has been maintained over the last half century by designers such as Daniel Weil and Robert Brunner, and continues to flourish through partners Jon Marshall and Piotr Woronkowicz. While the output today is just as likely to be computing hardware and electric vehicles as cookware and cosmetic packaging, the challenge of finding magic and meaning in the meeting of form and function remains the same."
				/>
			</div>
		{/if}
	</div>

	<div class="mt-10 w-full">
		<img
			class="aspect-video w-full bg-center object-cover"
			src="https://images.unsplash.com/photo-1796570630681-5df50369a30c?q=80&w=2665&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
			alt=""
		/>
	</div>

	<div class="mt-10 grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,500px),1fr))] gap-10">
		<div class="aspect-4/5 overflow-hidden">
			<img
				class="h-full w-full bg-center object-cover"
				src="https://images.unsplash.com/photo-1796221867490-e5a45795f7e9?q=80&w=2047&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
				alt=""
			/>
		</div>

		<div class="aspect-4/5 overflow-hidden">
			<img
				class="h-full w-full bg-center object-cover"
				src="https://images.unsplash.com/photo-1788521879245-420ff2431c0b?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
				alt=""
			/>
		</div>
	</div>

	<div class="mt-10 grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,500px),1fr))] gap-10">
		<div class="aspect-4/5 overflow-hidden">
			<img
				class="h-full w-full bg-center object-cover"
				src="https://images.unsplash.com/photo-1797017009040-33579f318fcb?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
				alt=""
			/>
		</div>

		<div class="aspect-4/5 overflow-hidden">
			<img
				class="h-full w-full bg-center object-cover"
				src="https://images.unsplash.com/photo-1797033247356-b88a056bf16b?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
				alt=""
			/>
		</div>
	</div>

	<div class="mb-10 flex h-auto w-full max-w-[1800px] items-center justify-start py-30">
		<Heading
			heading="The Secret Life of Things"
			content="Industrial design, the art of helping objects tell their stories, has been a key part of Pentagram from the start. The legendary Sir Kenneth Grange, designer of the Anglepoise lamp and British Rail’s InterCity 125 train, was one of the firm’s five founders. That commitment has been maintained over the last half century by designers such as Daniel Weil and Robert Brunner, and continues to flourish through partners Jon Marshall and Piotr Woronkowicz. While the output today is just as likely to be computing hardware and electric vehicles as cookware and cosmetic packaging, the challenge of finding magic and meaning in the meeting of form and function remains the same."
		/>
	</div>

	<div class="mt-10 grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,500px),1fr))] gap-10">
		<div class="aspect-4/5 overflow-hidden">
			<img
				class="h-full w-full bg-center object-cover"
				src="https://images.unsplash.com/photo-1797017009040-33579f318fcb?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
				alt=""
			/>
		</div>

		<div class="aspect-4/5 overflow-hidden">
			<img
				class="h-full w-full bg-center object-cover"
				src="https://images.unsplash.com/photo-1797033247356-b88a056bf16b?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
				alt=""
			/>
		</div>
	</div>
</main>
