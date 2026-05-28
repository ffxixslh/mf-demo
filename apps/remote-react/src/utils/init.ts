import { createElement } from "react";
import { createRoot } from "react-dom/client";

function init(Cpn: React.FC, id: string) {
	const container = document.getElementById(id);
	if (!container) {
		throw new Error("Could not find container");
	}
	const app = createRoot(container, {
		identifierPrefix: id,
	});
	app.render(createElement(Cpn));
	return app;
}

export default init;
