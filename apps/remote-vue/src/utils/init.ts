import { createPinia } from "pinia";
import { type Component, createApp } from "vue";

const pinia = createPinia();

function init(cpn: Component, id: string) {
	const container = document.getElementById(id);
	if (!container) {
		throw new Error("Could not find container");
	}
	const app = createApp(cpn, {
		name: id,
	}).use(pinia);
	app.mount(container);
	return app;
}

export default init;
