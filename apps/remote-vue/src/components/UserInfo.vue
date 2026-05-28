<script setup lang="ts">
import useUserStore from "../stores/user.ts";
import { computed } from "vue";

const userStore = useUserStore()
const name = computed(() => userStore.name)
const setName = userStore.setName

</script>

<script lang="ts">
export default {
  name: "UserInfo",
}
</script>

<template>
  <div>
    <div>Name: {{name}}</div>

    <button @click="() => setName('vue-' + Date.now().toString())">Set name</button>
  </div>
</template>

<style scoped>

</style>