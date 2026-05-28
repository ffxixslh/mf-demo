<script setup lang="ts">
import Button from "./components/Button.vue";
import UserInfo from "./components/UserInfo.vue";
</script>

<template>
  <div class="content">
    <h1>Remote Vue</h1>
    <div>
      <Button />
    </div>

    <div>
      <UserInfo />
    </div>
  </div>
</template>

<style scoped>
.content {
  display: flex;
  min-height: 100vh;
  line-height: 1.1;
  text-align: center;
  flex-direction: column;
  justify-content: center;
}

.content h1 {
  font-size: 3.6rem;
  font-weight: 700;
}

.content p {
  font-size: 1.2rem;
  font-weight: 400;
  opacity: 0.5;
}
</style>
