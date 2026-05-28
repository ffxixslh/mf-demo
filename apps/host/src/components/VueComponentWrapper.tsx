// import initVue from "remoteVue/init";
import { init as initVue } from "remoteVue/utils";
import { loadRemote } from "@module-federation/enhanced/runtime";
import { useLayoutEffect, useRef } from "react";

type VueComponent = any;

function VueComponentWrapper(props: {
	/**
	 * 组件路径或组件示例
	 */
	component: string | object;
	/**
	 * ID
	 */
	id: string;
}) {
	const { component, id } = props;
	const containerRef = useRef<HTMLDivElement>(null);
	const appRef = useRef<VueComponent>(null);

	useLayoutEffect(() => {
		if (!containerRef.current) {
			return;
		}

		function mount(cpn: VueComponent) {
			appRef.current = initVue(cpn, id);
		}

		function unmount() {
			appRef.current?.unmount();
			appRef.current = null;
		}

		async function main() {
			if (typeof component === "string") {
				const loadResult = await loadRemote<{ default: VueComponent }>(
					component,
				);
				if (!loadResult) {
					throw new Error("Component was not found");
				}
				mount(loadResult.default);
			} else {
				mount(component);
			}
		}

		main();

		return unmount;
	}, [component, id]);

	return <div id={id} ref={containerRef} />;
}

export default VueComponentWrapper;
