import { defineStore } from "pinia";
import { readonly, ref } from "vue";

const useUserStore = defineStore("user", () => {
	const name = ref<string>("-");
	return {
		name: readonly(name),
		setName: (value: string) => {
			name.value = value;
		},
	};
});

export default useUserStore;
