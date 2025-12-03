<script lang="ts">
	import * as Form from '$lib/components/ui/form/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import { type FormSchema, type FormClientSchema } from '$lib/schemas/index';
	import { SvelteMap } from 'svelte/reactivity';
	import { type Infer, type SuperForm } from 'sveltekit-superforms';

	interface Props {
		list: SvelteMap<string, Infer<FormSchema>>;
		form: SuperForm<Infer<FormSchema>>;
	}

	let { form, list = $bindable(new SvelteMap()) }: Props = $props();

	const { form: formData } = form;

</script>

	<Form.Field {form} name="name">
		<Form.Control>
			{#snippet children({ props })}
				<Form.Label>Идентификатор комнаты</Form.Label>
				<Input {...props} bind:value={$formData.name} />
			{/snippet}
		</Form.Control>
		<Form.FieldErrors />
	</Form.Field>
	<Form.Field {form} name="area">
		<Form.Control>
			{#snippet children({ props })}
				<Form.Label>Площадь комнаты</Form.Label>
				<Input type="number" step=0.01 {...props} bind:value={$formData.area} />
			{/snippet}
		</Form.Control>
		<Form.FieldErrors />
		<Form.Description>Введите данные</Form.Description>
	</Form.Field>
