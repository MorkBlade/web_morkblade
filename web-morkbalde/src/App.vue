
<template>
  <div class="app-wrapper">
    <Aurora
      :color-stops="['#3c49be', '#87123b', '#0a61a9']"
      :amplitude="0.7"
      :blend="0.5"
      :speed="1.0"
      :intensity="1.2"
      class="w-full h-full"
    />
    <Layout />
  </div>
</template>

<script setup>
  import { useRoute } from 'vue-router';
  import Aurora from "@/blocks/Backgrounds/Aurora/Aurora.vue";
  import Layout from '@/views/layout/index.vue'

  const route = useRoute();
</script>

<style scoped>
.app-wrapper {
  width: 100%;
  height: 100%;
  overflow: auto;
  /* background-image: url('@/assets/images/bg.png'); */
  background-color: #1e1d36;
  background-size: cover;
  background-repeat: repeat-x;
  position: fixed;
  top: 0;
  left: 0;
}
</style>
