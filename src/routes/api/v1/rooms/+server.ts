import type { RequestEvent } from "@sveltejs/kit";
import { db } from '$lib/server/surreal';
import { jsonify } from "surrealdb";
import type { OutSchema } from "$lib/schemas";
import type { Infer } from "sveltekit-superforms/server";


export async function POST(event: RequestEvent) {
	const data: Infer<OutSchema> = await event.request.json();
	console.log("submited",data);
	await db.ready;
	const result = db.insert("rooms",data);
	return new Response(JSON.stringify(await result), { status: 200 });
}

export async function GET(event: RequestEvent) {

}
