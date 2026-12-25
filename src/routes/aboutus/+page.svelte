<script>
	import Heading from '#lib/components/Heading.svelte';
	import { fly } from 'svelte/transition';

	let show = $state(false);

	$effect(() => {
		show = true;
	});
</script>

<div
	class="flex h-full w-full max-w-[1800px] flex-col items-start justify-start gap-10 border border-orange-500 pt-30"
>
	{#if show}
		<div
			in:fly={{ y: 20, duration: 700 }}
			class="flex max-w-[800px] flex-col items-start justify-start"
		>
			<Heading
				heading="Who we are"
				content="Monkwork crafts original brand and visual identities. In a digital world full of AI,
				audiences are actively searching for what’s genuine. We deliver authentic, human-made work
				that sets your company apart and earns real customer trust. We don’t use AI for our work,
				everything we create is original, embracing human emotion, creativity, and real human effort
				over automation."
			/>
		</div>
		<div
			in:fly={{ y: 20, duration: 700 }}
			class="flex max-w-[800px] flex-col items-start justify-start"
		>
			<Heading
				heading="What we do"
				content="Monkwork crafts original brand and visual identities. In a digital world full of AI,
				audiences are actively searching for what’s genuine. We deliver authentic, human-made work
				that sets your company apart and earns real customer trust. We don’t use AI for our work,
				everything we create is original, embracing human emotion, creativity, and real human effort
				over automation."
			/>
		</div>

		<div
			in:fly={{ y: 20, duration: 700 }}
			class="flex max-w-[800px] flex-col items-start justify-start"
		>
			<Heading
				heading="Why work with us"
				content="Monkwork crafts original brand and visual identities. In a digital world full of AI,
				audiences are actively searching for what’s genuine. We deliver authentic, human-made work
				that sets your company apart and earns real customer trust. We don’t use AI for our work,
				everything we create is original, embracing human emotion, creativity, and real human effort
				over automation."
			/>
		</div>
		<div class="flex h-full flex-col border border-blue-500">Contact</div>
	{/if}
</div>
