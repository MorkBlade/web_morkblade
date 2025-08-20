<template>
  <div class="slider-base-block">
    <div class="el-slider-box">
      <el-slider v-model="sliderValue"/>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
const sliderValue = ref(0)

/* const formatTooltip = (val: number) => {
  return val / 100
} */
</script>

<style>
.slider-base-block {
  max-width: 470px;
  display: flex;
  align-items: center;
}
.slider-base-block .el-slider {
  top: 12px;
  left: 11px;
  position: absolute;
  width: 98%;
  height: 41px;
  --el-slider-runway-height: 15px;
  --el-slider-bar-height: 15px;
}
.slider-base-block .demonstration {
  font-size: 14px;
  color: var(--el-text-color-secondary);
  line-height: 44px;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-bottom: 0;
}
.slider-base-block .demonstration + .el-slider {
  flex: 0 0 70%;
}
.slider-base-block .el-slider .el-slider__bar {
  height: 15px !important;
  background-image: url('@/assets/images/progress_v2.svg') !important;
  background-color: transparent;
  background-repeat: no-repeat;
}
.el-slider .el-slider__runway {
  height: 15px !important;
  background-color: transparent;
}
.el-slider-box {
  width: 100%;
  height: 60px;
  background-image: url('@/assets/images/progress_bg.svg');
  background-repeat: no-repeat;
  position: relative;
}
.el-slider__button {
  background-image: url('@/assets/images/progress_touch.svg');
  border: none;
  background-color: transparent;
  width: 22px;
  height: 22px;
}
.el-slider__button-wrapper {
  top: -12px;
}
</style>
