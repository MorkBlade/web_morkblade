<template>
  <div class="link-box">
    <div class="link-rt fade-in">
      <div class="link-rt-title">
        <p>快速触发RT：</p>
        <el-switch v-model="switchValue" />
      </div>
      <span>在行程中任意位置动态识别按下与抬起动作，极大提升响应速度，又简称RT。</span>
      <FadeContent
          :blur="true"
          :duration="800"
          :delay="200"
          :threshold="0.1"
          :initial-opacity="0"
          easing="ease-out"
          class-name="my-fade-content"
          v-if="switchValue"
        >
        <div class="content-to-fade">
          <div class="link-rt-item">
            <span>按下（触发）:</span>
            <ELSlider/>
          </div>
          <div class="link-rt-item" style="margin-top: 25px;">
            <span>抬起（重置）:</span>
            <ELSlider/>
          </div>
          <div class="link-rt-title" style="margin-top: 35px;">
            <p>连续快速触发RT：</p>
            <el-switch v-model="switchValue1" />
          </div>
          <span>启用时，快速触发在完全松开按键时才会终止。禁用时，松开按键到轴体发行程终止快速触发。</span>
        </div>
      </FadeContent>
    </div>
  </div>
</template>

<script setup>
import FadeContent from "@/blocks/Animations/FadeContent/FadeContent.vue";
import ELSlider from '@/components/el-slider.vue';

const switchValue = ref(false)
const switchValue1 = ref(false)

const props = defineProps({
  sliderVal: {
    type: Number,
    default: 0
  }
});

</script>

<style scoped lang="scss">
.link-btn {
    width: var(--size-35);
    height: var(--size-35);
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    //background-image: url('@/assets/images/link_icon1.svg');
    background-size: cover;
    background-repeat: no-repeat;
    position: absolute;
    left: var(--performance-link-btn-left);
    top: var(--performance-link-btn-top);
    img {
      width: var(--size-16);
      height: var(--size-16);
      object-fit: fill;
    }
  }
  .link-box {
    margin-left: var(--spacing-75);
    width: var(--size-670);
    height: 100%;
    .link-rt {
      color: #8d8b8b;
      font-size: 16px;
      .link-rt-title {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: #fff;
        font-size: 18px;
        & p {
          margin: 0;
        }
      }
      .link-rt-item {
        color: #fff;
        margin-top: 15px;
        span {
          margin-bottom: 5px;
          display: inline-block;
        }
      }
    }
    
  }
</style>
