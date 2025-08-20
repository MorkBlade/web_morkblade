<template>
  <div class="key-calibration-container">
    <div class="key-calibration-title fade-in">
      <div>
        <span>校准说明</span>
        <p>校准时请完全按下按键保持1到2秒，同时上下左右轻微摇晃按键。</p>
      </div>
      <div
        class="start-btn"
        :class="switchClass"
        @click="onStart"
        @mouseenter="onMouseEnter"
        @mouseleave="onMouseLeave"
      >
        <span>{{ isStart ? '结束校准' : '开始校准' }}</span>
      </div>
    </div>
    <div class="key-calibration-content fade-in">
      <div class="left-box">
        <div style="width: 50%;">
          <p>1.按下需要校准的按键；</p>
          <img src="@/assets/images/keyboard_calibration_bg.svg" alt="" style="margin-left: 50px;">
        </div>
        <div style="width: 50%;">
          <p>2.长按保持。等待校准；</p>
          <img src="@/assets/images/check_btn.svg" alt="" style="margin-left: 50px;">
        </div>
        <div style="width: 100%;">
          <p>3.查看校准结果。</p>
          <div style="display: flex; justify-content: space-around;">
            <img src="@/assets/images/un_btn.svg" alt="">
            <img src="@/assets/images/success_btn.svg" alt="">
            <img src="@/assets/images/error_btn.svg" alt="">
          </div>
        </div>
      </div>
      <div class="echarts-box">
        <CalibrationMode v-model:isStart="isStart" />
      </div>
    </div>
  </div>
</template>
<script setup>
import emitter from '@/utils/emitter';
//import { usePerformanceStore } from '@/stores';

import CalibrationMode from './CalibrationMode.vue';

//const performanceStore = usePerformanceStore();
const isAct = ref(false);
const isStart = ref(false);

const keys = ref([]);
const keyID = ref(0);
const isVersion2 = ref(localStorage.getItem('keyboardVersion') === 'v2');
const inputText = ref('');
const startTime = ref(null);
const endTime = ref(null);

emitter.on('versionChange', (flag) => {
  if (flag) {
    setTimeout(() => {
      isVersion2.value = localStorage.getItem('keyboardVersion') === 'v2';
    }, 240);
  }
});

const onStart = () => {
  isStart.value = !isStart.value;
  if (!isStart.value) {
    //isVersion2.value ? performanceStore.calibrationEndV2() : performanceStore.calibrationEnd();
  }
  isAct.value = false;
};

const onMouseEnter = () => {
  isAct.value = true;
};
const onMouseLeave = () => {
  isAct.value = false;
};

const switchClass = computed(() => {
  if (isStart.value) {
    return 'is-pending';
  } else if (isAct.value) {
    return 'is-active';
  } else {
    return '';
  }
});

const addKey = (event) => {
  const { key } = event;
  const existingKey = keys.value.find((k) => k.name === key);

  if (existingKey) {
    existingKey.pressed = true;
  } else {
    keys.value.push({ id: keyID.value++, name: key, pressed: true });
  }

  if (startTime.value === null) {
    startTime.value = Date.now();
  }
  endTime.value = Date.now();
  inputText.value += key;
};

const releaseKey = (event) => {
  const key = keys.value.find((k) => k.name === event.key);
  if (key) {
    key.pressed = false;
    setTimeout(() => {
      if (!key.pressed) {
        removeKey(key.id);
      }
    }, 1000);
  }
};

const removeKey = (id) => {
  const index = keys.value.findIndex((k) => k.id === id);
  if (index > -1) {
    keys.value.splice(index, 1);
  }
};

const delay = (ms) => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};

onMounted(async () => {
  window.addEventListener('keydown', addKey);
  window.addEventListener('keyup', releaseKey);
  window.addEventListener('blur', () => {
    keys.value.forEach((key) => {
      key.pressed = false;
      setTimeout(() => {
        if (!key.pressed) {
          removeKey(key.id);
        }
      }, 1000);
    });
  });
});

onUnmounted(() => {
  window.removeEventListener('keydown', addKey);
  window.removeEventListener('keyup', releaseKey);
  window.removeEventListener('blur', () => {});
});
</script>

<style scoped lang="scss">
.key-calibration-container {
  //height: var(--size-350);
  //background-image: url('@/assets/images/performance_bg.svg');
  background-size: cover;
  background-repeat: no-repeat;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;

  .echarts-box {
    width: var(--size-1040);
    //height: 400px;
    display: flex;
    justify-content: end;
    overflow: hidden;
    border-left: 1px solid #404040;
    /* .show-echarts {
      background-image: url('@/assets/images/echarts_bg.svg');
      background-size: cover;
      background-repeat: no-repeat;
    } */
  }
  .key-calibration-title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    span {
      font-size: var(--font-size-18);
      font-family: 'CN Heavy';
      color: #ffffff;
    }
    p {
      font-size: var(--font-size-14);
      color: #cccccc;
      margin-top: var(--spacing-5);
      margin-bottom: 0;
    }
    .start-btn {
      width: var(--size-120);
      height: var(--size-35);
      font-family: 'CN Heavy';
      background-image: url('/src/assets/images/save_bg.svg');
      background-repeat: no-repeat;
      text-align: center;
      line-height: var(--size-35);
      cursor: pointer;
      transition: transform 0.3s ease;
      &:hover {
        transform: scale(1.08);
        background-image: url('/src/assets/images/save_bgc.svg');
      }
      span {
        font-size: var(--font-size-16);
        color: #fff;
        top: var(--spacing-6);
      }
    }
    .is-active {
      background-image: url('/src/assets/images/save_bg.svg');
    }
    .is-pending {
      background-image: url('/src/assets/images/save_bg.svg');
    }
  }
  .key-calibration-content {
    display: flex;
    justify-content: space-between;
    width: 100%;
    height: 100%;
    .left-box {
      width: var(--size-550);
      display: flex;
      flex-wrap: wrap;
      p {
        margin: 25px 0;
        color: #fff;
      }
    }
  }
}
</style>
