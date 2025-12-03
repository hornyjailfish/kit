<script lang="ts">
	import type { PageData } from './$types.js';
	import List from '../components/List.svelte';
	import { outSchema, roomsClientSchema, roomsSchema, type FormSchema } from '$lib/schemas/index';
	import { superForm, type Infer } from 'sveltekit-superforms/client';
	import { SvelteMap } from 'svelte/reactivity';
	import RoomForm from '../components/Form.svelte';
	import { Button } from '$lib/components/ui/button';
	import { zod4Client } from 'sveltekit-superforms/adapters';
	import * as Form from '$lib/components/ui/form';

	let { data }: { data: PageData } = $props();
	let rooms = new SvelteMap<string, Infer<FormSchema>>();

	const form = superForm(data.form, {
		validators: zod4Client(roomsClientSchema),

		// onSubmit: async (data) => {
		// 	const room = Object.fromEntries(data.formData.entries());
		// 	room.id = new RecordId('rooms', room.name);
		// 	console.log('onsub', room);
		// 	data.jsonData(room);
		// 	rooms.set(room.id.toString(), room);
		// }
	});

	// const outform = superForm(data.form, {
	// 	validators: zod4Client(outSchema)
	// });

	const { form: formData, enhance, validateForm } = form;

	function onclean(
		e: MouseEvent & { currentTarget: EventTarget & (HTMLButtonElement | HTMLAnchorElement) }
	) {
		e.preventDefault();
		form.reset();
		rooms.clear();
	}

	async function onclick(
		event: SubmitEvent & { currentTarget: EventTarget & HTMLFormElement }
	) {
		event.preventDefault();
		const result = await validateForm();
		if (result.valid) {
			const id = $formData.name;
			$formData.id = id;
			console.log('submiting...', id);
			rooms.set($formData.id.toString(), $formData);
			form.message.set('Добавлена комната');
		} else {
			form.submit();
		}
	}

	async function onsubmit(event: SubmitEvent) {
		event.preventDefault();
		const data = rooms.values().toArray();
		console.log('submiting...', data);
		fetch('/api/v1/rooms', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(data),
		});
	}
</script>

<div class=" p-1 flex flex-col gap-4">
	<form method="POST" onsubmit={onclick} use:enhance>
		<RoomForm list={rooms} {form} />
		<span class="flex flex-row gap-2 justify-around">
			<Form.Button type="submit" class="flex-1" variant="secondary" >Добавить</Form.Button>
			<Button type="reset" variant="destructive" onclick={onclean}>Очистить</Button>
		</span>
	</form>
	<br />
	{#if rooms.size > 0}
		<List items={rooms} />
		<form method="POST" {onsubmit}>
			<Button type="submit">Сохранить</Button>
		</form>
	{/if}
</div>
