import { pluginModuleFederation } from "@module-federation/rsbuild-plugin";
import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";

export default defineConfig({
	server: {
		port: 2000,
	},
	plugins: [
		pluginReact(),
		pluginModuleFederation({
			name: "host",
			remotes: {
				remoteReact: "remoteReact@http://localhost:3000/remoteEntry.js",
				remoteVue: "remoteVue@http://localhost:4000/remoteEntry.js",
			},
			experiments: {
				// 异步加载，否则会报错
				asyncStartup: true,
			},
			shared: {
				react: {
					eager: true,
					singleton: true,
				},
				"react-dom": {
					eager: true,
					singleton: true,
				},
				vue: {
					eager: true,
					singleton: true,
				},
				pinia: {
					eager: true,
					singleton: true,
				},
			},
		}),
	],
});
