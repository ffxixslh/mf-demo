import useUserStore from "../stores/user.ts";

function UserInfo() {
	const { name, setName } = useUserStore();

	return (
		<div>
			<div>Name: {name}</div>

			<button onClick={() => setName("react-" + Date.now().toString())}>
				Set name
			</button>
		</div>
	);
}

export default UserInfo;
