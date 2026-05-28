import { useState } from "react";

function Button() {
	const [count, setCount] = useState(0);

	return (
		<button
			type={"button"}
			onClick={() => {
				setCount((count) => count + 1);
			}}
		>
			Now count is: {count}
		</button>
	);
}

export default Button;
