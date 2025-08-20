<template>
    <div class="nav-warp">
        <div v-for="(item, index) in navArry" :style="{width:item.width}">{{ item.name }}</div>
    </div>
</template>

<script setup>

defineProps({
  navArry: {
    type: Array,
    default: [],
  },
})
</script>
<style lang="scss">
.nav-warp {
    display: flex;
    width: 100%;
    color: #fff;
    font-size: var(--font-size-16);
}
</style>