<template>
  <div class="quick-trigger-box">
    <travelTestCard :sliderVal="singleTravel" />
    <setTravelCard :sliderVal="singleTravel"/>
    <setRTCard/>
  </div>
</template>

<script setup>

import ELSlider from '@/components/el-slider.vue';
import travelTestCard from './components/travel-test-card.vue';
import setTravelCard from './components/set-travel-card.vue';
import setRTCard from './components/set-rt-card.vue';

const singleTravel = ref(0)

const switchValue = ref(true)
const switchValue1 = ref(true)


</script>

<style scoped lang="scss">
.quick-trigger-box {
  display: flex;
  justify-content: space-between;  
}
</style>
