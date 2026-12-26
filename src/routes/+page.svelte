<script>
	import Heading from '#lib/components/Heading.svelte';
	import { fly } from 'svelte/transition';

	let show = $state(false);

	$effect(() => {
		show = true;
	});

	const northbeamPayCover =
		'https://images.unsplash.com/photo-1795792453735-4f5eda246e30?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';
	const canopymetricsCover =
		'https://images.unsplash.com/photo-1761682708053-f3fa46cf5c92?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';
	const vanguardFinancialCover =
		'https://images.unsplash.com/photo-1795258161765-fe3a0ac929ce?q=80&w=1936&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';
	const StackStoreCover =
		'https://images.unsplash.com/photo-1793768364263-44ae5667c55c?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';
	const eyeCandyCover =
		'https://plus.unsplash.com/premium_photo-1794917084711-8bbfd2570b50?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';

	let projectList = $state([
		{
			projectName: 'Solstice',
			projectCover: northbeamPayCover,
			description:
				'A vibrant visual identity and editorial system for a culture-forward creative festival, balancing bold typography with a warm, sunlit palette.',
			projectUrl: '/northbeampay'
		},

		{
			projectName: 'Wild Common',
			projectCover: canopymetricsCover,
			description:
				'A nature-led brand world for an independent goods company, built through organic forms, expressive print, and considered packaging.',
			projectUrl: '/canopymetrics'
		},
		{
			projectName: 'Good Measure',
			projectCover: vanguardFinancialCover,
			description:
				'A playful identity and campaign for a modern craft spirits studio, pairing rich illustration with a precise, collectible design language.',
			projectUrl: '/vanguardfinancial'
		},
		{
			projectName: 'Field Notes',
			projectCover: StackStoreCover,
			description:
				'A tactile publication and digital archive celebrating everyday landscapes through photography, interviews, maps, and experimental layouts.',
			projectUrl: '/stackstore'
		},
		{
			projectName: 'Kinetica',
			projectCover: eyeCandyCover,
			description:
				'A motion-led identity for an independent design studio, exploring rhythm, transformation, and bright geometric forms across digital and print.',
			projectUrl: '/eyecandy'
		},
		{
			projectName: 'Sunday Service',
			projectCover: northbeamPayCover,
			description:
				'A relaxed hospitality brand and launch campaign rooted in long lunches, local makers, expressive menus, and sun-drenched moments.',
			projectUrl: '/northbeampay'
		},

		{
			projectName: 'The Green Room',
			projectCover: canopymetricsCover,
			description:
				'A bold brand refresh for a community arts space, translating its creative energy into a flexible sign system and an inviting digital experience.',
			projectUrl: './canopymetrics'
		},
		{
			projectName: 'Odd Objects',
			projectCover: vanguardFinancialCover,
			description:
				'A whimsical art direction project celebrating curious objects, unconventional materials, and the visual stories hidden in ordinary things.',
			projectUrl: './vanguardfinancial'
		}
	]);
</script>

<div class="mb-10 flex h-auto w-full max-w-[1800px] items-center justify-start">
	{#if show}
		<div
			in:fly={{ y: 20, duration: 700 }}
			class="flex max-w-[800px] flex-col items-start justify-start py-30"
		>
			<Heading
				heading="100% Human. Zero AI. Built for Trust."
				content="Monkwork is my personal design studio and creative playground, a space where I explore ideas across typography, vector art, print and photography. In a digital world crowded with AI, people are actively searching for what’s genuine. I don’t use AI in my work. Everything I create is original, built on human emotion, intuition, and real effort rather than automation. Occasionally, I partner with clients on brand and design work, because human-made is the new luxury."
			/>
		</div>
	{/if}
</div>

<div class="flex flex-col items-center gap-10">
	<div class="grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,500px),1fr))] gap-10">
		{#each projectList as project, index (project.projectName)}
			<a
				href={project.projectUrl}
				in:fly|global={{ y: 50, duration: 500, delay: 100 + index * 150 }}
				class="mb-3 flex flex-col overflow-hidden transition-all duration-300 ease-out hover:scale-[1.005]"
			>
				<div class="aspect-4/5 w-full overflow-hidden">
					<img
						class="h-full w-full object-cover"
						src={project.projectCover}
						alt={project.projectName}
					/>
				</div>
				<div class="flex-1 bg-white py-3">
					<p class="text-lg font-semibold">
						{project.projectName}
					</p>
					<p class="mt-1 line-clamp-2 text-neutral-800">
						{project.description}
					</p>
				</div>
			</a>
		{/each}
	</div>
</div>

<!-- Monkwork crafts original brand and visual identities. In a digital world full of AI, audiences are actively searching for what’s genuine. We deliver authentic, human-made work that sets your company apart and earns real customer trust. We don’t use AI for our work, everything we create is original, embracing human emotion, creativity, and real human effort over automationt—because human-made is the new luxury. -->
