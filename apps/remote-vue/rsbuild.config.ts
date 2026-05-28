import { pluginModuleFederation } from "@module-federation/rsbuild-plugin";
import { defineConfig } from "@rsbuild/core";
import { pluginBabel } from "@rsbuild/plugin-babel";
import { pluginVue } from "@rsbuild/plugin-vue";
import { pluginVueJsx } from "@rsbuild/plugin-vue-jsx";

// Docs: https://rsbuild.rs/config/
export default defineConfig({
	server: {
		port: 4000,
		cors: { origin: "*" },
	},
	plugins: [
		pluginBabel({
			include: /\.(?:jsx|tsx)$/,
		}),
		pluginVue(),
		pluginVueJsx(),
		pluginModuleFederation({
			name: "remoteVue",
			exposes: {
				"./Button": "./src/components/Button.vue",
				"./UserInfo": "./src/components/UserInfo.vue",
				"./init": "./src/utils/init.ts",
				"./components": "./src/components/index.ts",
				"./utils": "./src/utils/index.ts",
			},
			filename: "remoteEntry.js",
			shared: {
				vue: {
					singleton: true,
					eager: true,
				},
				pinia: {
					singleton: true,
					eager: true,
				},
			},
		}),
	],
	output: {
		assetPrefix: "http://localhost:4000",
	},
});
