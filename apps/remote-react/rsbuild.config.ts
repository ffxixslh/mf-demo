import { pluginModuleFederation } from "@module-federation/rsbuild-plugin";
import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";

// Docs: https://rsbuild.rs/config/
export default defineConfig({
	server: {
		port: 3000,
		cors: { origin: "*" },
	},
	plugins: [
		pluginReact(),
		pluginModuleFederation({
			name: "remoteReact",
			exposes: {
				"./Button": "./src/components/Button.tsx",
				"./UserInfo": "./src/components/UserInfo.tsx",
				"./init": "./src/utils/init.ts",
			},
			filename: "remoteEntry.js",
			shared: {
				react: {
					singleton: true,
					eager: true,
				},
				"react-dom": {
					singleton: true,
					eager: true,
				},
			},
		}),
	],
	output: {
		assetPrefix: "http://localhost:3000",
	},
});
