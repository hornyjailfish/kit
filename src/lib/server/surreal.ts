import { Surreal } from 'surrealdb';
import { SURREAL_ENDPOINT, SURREAL_PASSWORD, SURREAL_USERNAME } from '$env/static/private';

export const db = await init();

async function init() {
	const surreal = new Surreal();
	console.log('surreal', import.meta.env.SURREAL_ENDPOINT, SURREAL_ENDPOINT);
	await surreal.connect(SURREAL_ENDPOINT + "/rpc", {
		namespace: "test",
		database: "data",
		auth: {
			username: SURREAL_USERNAME,
			password: SURREAL_PASSWORD,
		}
	});
	return surreal;
}
