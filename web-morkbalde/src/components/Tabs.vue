<template>
  <div class="tabs-container">
    <div class="top-menu">
      <div
        v-for="(item, idx) in TabMenu"
        :key="idx"
        class="tab-menu-item"
        :class="idx === tabItem ? 'is-active' : ''"
        @click="changeTabMenu(idx)"
      >
        {{ item }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  TabMenu: {
    type: Array,
    default: [],
  },
})
const tabItem = ref(0)
const emits = defineEmits(['change']);
const changeTabMenu = (idx) => {
  tabItem.value = idx;
  emits('change', idx);
}
</script>

<style scoped lang="scss">
.tabs-container {
  display: flex;
  .top-menu {
    width: 100%;
    height: var(--size-60);
    display: flex;
    .tab-menu-item {
      width: var(--size-150);
      height: var(--size-40);
      font-size: var(--font-size-14);
      background-image: url('@/assets/images/unselect.png');
      background-size: contain;
      color: #fff;
      margin-right: 30px;
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      &:hover {
        background-image: url('@/assets/images/select_hover.png');
      }
    }
    .is-active {
      background-image: url('@/assets/images/mysetting_bg.png');
      &:hover {
        background-image: url('@/assets/images/mysetting_bg.png');
      }
    }
  }
}
  
</style>
