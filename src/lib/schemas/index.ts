import { Geometry, StringRecordId, RecordId } from "surrealdb";
import { z } from "zod";

z.config(z.locales.ru());

export const roomsSchema = z.object({
	id: z.custom<RecordId<"rooms"> | StringRecordId | string>((val: unknown) => {
		if (typeof val === "string") return new RecordId("rooms", val);
		if (val instanceof StringRecordId) return new RecordId("rooms", val.rid);
		if (val instanceof RecordId) return val;
		throw new Error("Invalid RecordId");
	}),
	name: z.string().min(2).max(50),
	area: z.float32().multipleOf(0.01).min(0).max(10000).optional(),
	geometry: z.custom<Geometry>().optional(),
	power: z.number().min(6).optional(),
});

export const outSchema = z.array(roomsSchema).min(1, "Add at least one item");

export const roomsClientSchema = roomsSchema.omit({ id: true });
export type FormClientSchema = typeof roomsClientSchema;
export type FormSchema = typeof roomsSchema;
export type OutSchema = typeof outSchema;
