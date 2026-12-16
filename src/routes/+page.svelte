<script>
	import { fly } from 'svelte/transition';

	let show = $state(false);

	$effect(() => {
		show = true;
	});

	const northbeamPayCover =
		'https://images.unsplash.com/photo-1795792453735-4f5eda246e30?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';
	const canopymetricsCover =
		'https://images.unsplash.com/photo-1796022483025-12321ab4b5e7?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';
	const vanguardFinancialCover =
		'https://images.unsplash.com/photo-1795258161765-fe3a0ac929ce?q=80&w=1936&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';
	const StackStoreCover =
		'https://images.unsplash.com/photo-1793768364263-44ae5667c55c?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';
	const eyeCandyCover =
		'https://plus.unsplash.com/premium_photo-1794917084711-8bbfd2570b50?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';

	let projectList = $state([
		{
			projectName: '01. Northbeam Pay',
			projectCover: northbeamPayCover,
			description:
				'Clearpath for Northbeam Pay, Redesigning a small-business payments platform to replace fragmented screens with clear transaction feedback, reliable document uploads, and trustworthy revenue data.',
			projectUrl: '/projects/northbeampay'
		},

		{
			projectName: '02. Canopy Metrics',
			projectCover: canopymetricsCover,
			description:
				'Canopy Metrics Designing an enterprise ESG reporting platform from the ground up to replace scattered supplier spreadsheets with automated emissions tracking and audit-ready compliance.',
			projectUrl: '/projects/canopymetrics'
		},
		{
			projectName: '03. Vanguard Financial',
			projectCover: vanguardFinancialCover,
			description:
				'Vanguard Financial Systems (VFS) for Aether Treasury Redesigning an enterprise treasury platform to replace manual spreadsheets with real-time cash tracking and automated currency hedging.',
			projectUrl: '/projects/vanguardfinancial'
		},
		{
			projectName: '04. StackStore',
			projectCover: StackStoreCover,
			description:
				'StackStore UX Revamp As part of a recent UX initiative, I collaborated with a local e-commerce platform to audit the existing experience and solve critical usability bottlenecks. This case study highlights key friction points discovered during the audit and details the targeted design solutions implemented to optimize the overall user journey.',
			projectUrl: '/projects/stackstore'
		},
		{
			projectName: '05. Components',
			projectCover: eyeCandyCover,
			description:
				'I love designing and experimenting with app components. After years of bringing ideas to life in Figma, I moved to code to explore polished interactions, responsive layouts, and real-world behavior—then test the results here.',
			projectUrl: '/projects/eyecandy'
		},
		{
			projectName: '06. Northbeam Pay',
			projectCover: northbeamPayCover,
			description:
				'Clearpath for Northbeam Pay, Redesigning a small-business payments platform to replace fragmented screens with clear transaction feedback, reliable document uploads, and trustworthy revenue data.',
			projectUrl: '/projects/northbeampay'
		},

		{
			projectName: '07. Canopy Metrics',
			projectCover: canopymetricsCover,
			description:
				'Canopy Metrics Designing an enterprise ESG reporting platform from the ground up to replace scattered supplier spreadsheets with automated emissions tracking and audit-ready compliance.',
			projectUrl: '/projects/canopymetrics'
		},
		{
			projectName: '08. Vanguard Financial',
			projectCover: vanguardFinancialCover,
			description:
				'Vanguard Financial Systems (VFS) for Aether Treasury Redesigning an enterprise treasury platform to replace manual spreadsheets with real-time cash tracking and automated currency hedging.',
			projectUrl: '/projects/vanguardfinancial'
		}
	]);
</script>

<div class="mb-10 flex h-auto w-full max-w-[1800px] items-center justify-start py-30">
	{#if show}
		<div
			in:fly={{ y: 20, duration: 700 }}
			class="flex max-w-[800px] flex-col items-start justify-start"
		>
			<div class="mb-2 text-lg font-semibold text-neutral-950">
				100% Human. Zero AI. Built for Trust.
			</div>
			<!-- <span class="my-1 dark:text-orange-500">⌁</span> -->

			<div class="mb-2">
				Monkwork crafts original brand identities, graphic design, photography, and video. In a
				digital world full of AI, audiences are actively searching for what’s genuine. We deliver
				authentic, human-made work that sets your company apart and earns real customer trust. We
				don’t use AI for our work, everything we create is original, embracing human emotion,
				creativity, and real human effort over automation.
			</div>
		</div>
	{/if}
</div>

<div class="flex flex-col items-center gap-10">
	<div class="grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,500px),1fr))] gap-10">
		{#each projectList as project, index (project.projectName)}
			<a
				href={project.projectUrl}
				in:fly|global={{ y: 50, duration: 500, delay: 100 + index * 150 }}
				class="flex flex-col overflow-hidden transition-all duration-300 ease-out hover:scale-[1.005]"
			>
				<div class="aspect-2/3 w-full overflow-hidden">
					<img
						class="h-full w-full object-cover"
						src={project.projectCover}
						alt={project.projectName}
					/>
				</div>
				<div class="flex-1 bg-white py-5">
					<p class="text-lg font-semibold">
						{project.projectName}
					</p>
					<p class="line-clamp-2 text-slate-500">
						{project.description}
					</p>
				</div>
			</a>
		{/each}
	</div>
</div>
