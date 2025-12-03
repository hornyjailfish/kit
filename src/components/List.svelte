<script lang="ts">
	import { SvelteMap, SvelteSet } from 'svelte/reactivity';
	import { type Infer } from 'sveltekit-superforms';

	import * as Table from '$lib/components/ui/table/index.js';
	import { type FormSchema, roomsSchema } from '$lib/schemas';
	import { cn } from '$lib/utils';
	import { Button } from '$lib/components/ui/button';

	interface Props {
		items: SvelteMap<string, Infer<FormSchema>>;
	}
	let { items = $bindable(new SvelteMap()) }: Props = $props();
</script>

	<Table.Root>
		<Table.Caption>Готовы для сохранения</Table.Caption>
		<Table.Header>
			<Table.Row>
				{#each roomsSchema.keyof().options as field, i}
					{#if i === 0}
						<Table.Head class="bg-muted text-left">{field}</Table.Head>
					{:else if i === roomsSchema.keyof().options.length - 1}
						<Table.Head class=" bg-muted text-right">{field}</Table.Head>
						<Table.Head class=" bg-muted text-right"></Table.Head>
					{:else}
						<Table.Head class="bg-muted">{field}</Table.Head>
					{/if}
				{/each}
			</Table.Row>
		</Table.Header>
		<Table.Body>
			{#each items.entries() as [_, item], i}
				<Table.Row>
					{#each Object.values(item) as value, i}
						{@const val = value ? value : typeof value}
						{@const grayout = value ? '' : 'text-gray-400'}
						{#if i === 0}
							<Table.Cell class={cn('font-medium', grayout)}>
								{val}
							</Table.Cell>
						{:else if i === Object.values(item).length - 1}
							<Table.Cell class={cn('text-end', grayout)}>{val}</Table.Cell>
							<Table.Cell class="text-end">
								<span
									onclick={() => {
										items.delete(item.id.toString());
									}}
									class="icon-[material-symbols--delete-sharp] text-rose-400"
								/>
							</Table.Cell>
						{:else}
							<Table.Cell class={grayout}>{val}</Table.Cell>
						{/if}
					{/each}
				</Table.Row>
			{/each}
		</Table.Body>
		<Table.TableFooter>
		</Table.TableFooter>
	</Table.Root>
