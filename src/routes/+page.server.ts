import type { PageServerLoad, Actions, RequestEvent } from "./$types.js";
import { superValidate } from "sveltekit-superforms";
import { zod4 } from "sveltekit-superforms/adapters";
import { roomsSchema } from "$lib/schemas/index";

export const load: PageServerLoad = async () => {
	return {
		form: await superValidate(zod4(roomsSchema)),
	};
};

export function POST(event: RequestEvent) {
	return new Response(null, { status: 200 });
}

export const actions: Actions = {
	default: async ({ request }) => {
		const data = await request.text();
		console.log("submited", data);
		return {
			form: await superValidate(zod4(roomsSchema))
		}
	}
};
