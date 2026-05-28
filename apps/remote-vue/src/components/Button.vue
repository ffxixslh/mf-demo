<script setup lang="ts">
import { ref } from "vue";

const count = ref(0);
</script>

<script lang="ts">
export default {
  name: "Button",
}
</script>

<template>
  <button type="button" @click="() => count = count + 1" class="button">
    Now count is: {{count}}
  </button>
</template>

<style scoped>
.button {
  border: none;

  border-radius: 4px;
  padding: 4px 8px;
  background: #fff;

  transition: .2s ease-in-out;
}

.button:active {
  background: #ccc;
}
</style>