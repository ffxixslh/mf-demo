import initReact from "remoteReact/init";
import { loadRemote } from "@module-federation/enhanced/runtime";
import { useLayoutEffect, useRef } from "react";
import type { Root } from "react-dom/client";

type ReactComponent = any;

function ReactComponentWrapper(props: {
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
	const appRef = useRef<Root>(null);

	useLayoutEffect(() => {
		if (!containerRef.current) {
			return;
		}

		function mount(cpn: ReactComponent) {
			appRef.current = initReact(cpn, id);
		}

		function unmount() {
			appRef.current?.unmount();
			appRef.current = null;
		}

		async function main() {
			if (typeof component === "string") {
				const loadResult = await loadRemote<{ default: ReactComponent }>(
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

export default ReactComponentWrapper;
