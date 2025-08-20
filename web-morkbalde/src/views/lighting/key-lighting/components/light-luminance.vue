<template>
  <div class="light-luminance">
    <div class="sleep-time-box">
      <span class="title">休眠时间:</span>
      <div
        class="cover-list"
        @click="toggleDropdown"
      >
        <span>{{ sleepTime }}</span>
        <img
          class="down-icon"
          src="@/assets/images/arrow_up.png"
          :style="{ transform: `rotate(${rotate}deg)` }"
        />
        <div class="drop-list" :style="{ height: `${defaultHeight}px` }">
          <ul>
            <li
              v-for="ite in LIGHT_SLEEP_DELAY"
              :key="ite.id"
              @click.stop="changeLightSleepDelay(ite)"
            >
              {{ ite.label }}
              <!-- {{ Number(ite.label.replace(' min', '')) === lingtingData.sleepTime }} -->
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="lumminance-box">
      <span class="title">亮度: </span>
      <div style="width: 232px;">
        <ELSlider/>
      </div>
      <!-- <horizontalSlider :sliderValue="lingtingData.luminance" :min="0" :max="max" @sendSliderVal="getLuminance" />
      <span class="show-value">{{ lingtingData.luminance || 0 }}</span> -->
    </div>
    <div class="speed-box">
      <span class="title">速度: </span>
      <div style="width: 232px;">
        <ELSlider/>
      </div>
      <!-- <horizontalSlider :sliderValue="lingtingData.speed" :min="0" :max="max" @sendSliderVal="getSpeed" />
      <span class="show-value">{{ lingtingData.speed || 0 }}</span> -->
    </div>
  </div>
</template>

<script setup>
import { scaleValue } from '@/utils/responsive.js';
import { LIGHT_SLEEP_DELAY } from '@/configs/constant/index.js';
import ELSlider from '@/components/el-slider.vue';
import { ref } from 'vue';

const lingtingData = defineModel();
const sleepTime = ref('永不休眠')
const defaultHeight = ref(0);
const rotate = ref(180);
console.log(LIGHT_SLEEP_DELAY)
const toggleDropdown = () => {
  defaultHeight.value = defaultHeight.value ? 0 : scaleValue(590);
  rotate.value = rotate.value ? 0 : 180;
};
const selectedId = ref(1);

const changeLightSleepDelay = async (ite) => {
  sleepTime.value = ite.label;
  selectedId.value = ite.id;
  defaultHeight.value = 0;
  //emits('changeSleepDelay', id, isVersion2.value);
};

/* const emits = defineEmits(['changeSleepDelay', 'changeLuminance', 'changeSpeed']);


const isVersion2 = ref(localStorage.getItem('keyboardVersion') === 'v2');
const selectedId = ref(lingtingData.value.sleepTime);
watch(
  () => lingtingData.value.sleepTime,
  (newVal) => {
    selectedId.value = newVal;
  },
  { deep: true },
);
const getSleepDelayLabel = (delay) => {
  if (!LIGHT_SLEEP_DELAY?.length) return '未设置';
  if (delay === 0 || !delay) return LIGHT_SLEEP_DELAY[LIGHT_SLEEP_DELAY.length - 1]?.label || '未设置';
  const index = LIGHT_SLEEP_DELAY.findIndex((ite) => ite.id === lingtingData.value.sleepTime);

  if (index < 0 || index >= LIGHT_SLEEP_DELAY.length) return LIGHT_SLEEP_DELAY[0]?.label || '未设置';
  return LIGHT_SLEEP_DELAY[index]?.label || '未设置';
};

// TODO logo keyboard灯光速度&亮度是否独立
const getLuminance = (val) => {
  if (lingtingData.value.luminance === val) return;
  lingtingData.value.luminance = val;
  emits('changeLuminance', val);
};

const getSpeed = (val) => {
  if (lingtingData.value.speed === val) return;
  if (isVersion2.value) {
    // v2 暂时没有休眠时间设置
    emits('changeSpeed', val, isVersion2.value);
  } else {
    lingtingData.value.speed = val;
    emits('changeSpeed', val);
  }
}; */
</script>

<style scoped lang="scss">
.light-luminance {
  display: flex;
  flex-direction: column;
  background-image: none;
  background-size: cover;
  background-repeat: no-repeat;

  .sleep-time-box {
    margin-top: var(--spacing-30);
    .cover-list {
      width: var(--size-230);
      height: var(--size-54);
      margin-top: var(--spacing-10);
      display: flex;
      align-items: center;
      justify-content: center;
      background-image: url('@/assets/images/sleep_bg.svg');
      background-size: contain;
      background-repeat: no-repeat;
      position: relative;
      cursor: pointer;

      .change-icon {
        width: var(--size-20);
        height: var(--size-20);
        object-fit: fill;
        margin-left: var(--spacing-11);
      }
      .down-icon {
        width: var(--size-13);
        height: var(--size-8);
        object-fit: fill;
        transition: transform 0.3s;
      }

      span {
        width: var(--spacing-110);
        border: none;
        color: #fff;
        display: inline-block;
        // margin: var(--spacing-8) 0 0 var(--spacing-16);
        height: var(--size-31);
        font-size: var(--font-size-18);
        font-family: 'CN Heavy';
        // margin: var(--spacing-5) var(--spacing-10) 0 var(--spacing-40);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .drop-list {
        position: absolute;
        bottom: 65px;
        z-index: 20;
        box-sizing: border-box;
        transition: height 0.3s ease;
        transform-origin: bottom;
        overflow: auto;
        display: flex;
        flex-direction: column-reverse;
        scrollbar-width: none;
        -ms-overflow-style: none;

        ul {
          list-style-type: none;
          background-color: #383838;
          display: flex;
          flex-direction: column-reverse;
          padding: 0;
          margin: 0;
          border-top-left-radius: 10px;
          border-top-right-radius: 10px;
          overflow: hidden;

          li {
            width: var(--size-230);
            text-align: center;
            margin-bottom: var(--spacing-5);
            color: #fff;
            padding: 10px 0;
            &:hover {
              background-color: #525252;
            }
          }
          .checked-item {
            background-color: #525252;
          }
        }
      }
      .drop-list::-webkit-scrollbar {
        display: none;
      }
    }

    .is-selected {
      background-image: url('@/assets/images/mysetting_bg.png');

      span {
        color: #fff !important;
      }

      //li {
      //  color: #000 !important;
      //  background-image: url('@/assets/images/item_bg_checked.gif') !important;
      //}
    }
  }

  .lumminance-box,
  .speed-box {
    margin: var(--spacing-50) var(--spacing-20) 0 var(--spacing-10);

    .show-value {
      display: inline-block;
      width: var(--size-30);
    }
  }

  .title {
    margin-right: 5px;
    color: #fff;
  }
}
</style>
