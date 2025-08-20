<template>
  <Tabs :TabMenu=menu @change="changeMenu" />
  <div>
    <quickTrigger v-if="!clickItem" />
    <switchSetting v-if="clickItem === 1" />
    <keyCalibration v-if="clickItem === 2" />
  </div>
</template>

<script setup>
  import Tabs from '@/components/Tabs.vue'
  import quickTrigger from './quick-trigger/index.vue';
  import switchSetting from './switch-setting/index.vue';
  import keyCalibration from './key-calibration/index.vue';
  const menu = ['快速触发', '轴体切换', '按键校准']
  const clickItem = ref(0);
  const changeMenu = (idx) => {
    clickItem.value = idx;
    console.log(clickItem.value)
  }
</script>

<style scoped>
</style>
