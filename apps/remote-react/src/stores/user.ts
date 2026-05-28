import { create } from "zustand";

const useUserStore = create<{
	name: string;
	setName: (name: string) => void;
}>((setState) => {
	return {
		name: "-",
		setName: (value: string) => {
			setState({ name: value });
		},
	};
});

export default useUserStore;
