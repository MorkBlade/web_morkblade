<template>
  <div class="set-travel-card-container">
    <div class="travel-test-card-header fade-in">
      <p>触发键程设置：</p>
      <p class="tip">触发键程越短，响应越快，但会增加误触的风险。</p>
    </div>
    <div class="travel-test-card-content fade-in">
      <div class="now-checked">当前已选：</div>
      <span class="color_blue">1个按键</span>

      <div class="travel-test-card">
        <div class="scale-box">
          <div class="progress-bar">
             <ELSlider/>
          </div>
        </div>
      </div>
      <div>
        <div class="now-checked">
          <p>死区设置：</p>
          <el-switch v-model="switchValue" />
        </div>
        
        <span class="font_color">自动限制触发键程，以避免误触、断触或不触发的情况。</span>
        <div class="die-box" v-if="switchValue">
          <FadeContent
            :blur="true"
            :duration="800"
            :delay="200"
            :threshold="0.1"
            :initial-opacity="0"
            easing="ease-out"
            class-name="my-fade-content"
          >
            <div class="content-to-fade">
              <div class="die-box-item">
                <span>按下死区:</span>
                <ELSlider/>
              </div>
              <div class="die-box-item">
                <span>抬起死区:</span>
                <ELSlider/>
              </div>
            </div>
          </FadeContent>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ELSlider from '@/components/el-slider.vue';
import FadeContent from "@/blocks/Animations/FadeContent/FadeContent.vue";

const switchValue = ref(false)

</script>

<style scoped lang="scss">
.set-travel-card-container {
  //width: 38%;
  height: 100%;
  display: flex;
  flex-direction: column;
  .travel-test-card-header {
    //width: 475px;
    display: flex;
    color: #fff;
    font-size: 18px;
    flex-direction: column;
    padding: 0 var(--spacing-80);
    & p {
      margin: 0;
    }
    .tip {
      color: #8d8b8b;
      font-size: 16px;
      margin-top: 5px;
    }
  }
  .travel-test-card-content {
    min-height: 340px;
    border-right: 1px solid #404040;
    border-left: 1px solid #404040;
    padding: 0 var(--spacing-80);
    .travel-test-card {
      margin-top: 20px;
      // display: flex;
      // background-image: url('@/assets/images/formation_test_bg.svg');
      background-size: cover;
      background-repeat: no-repeat;
      
      .switch-box {
        width: var(--size-170);
        height: var(--size-36);
        line-height: var(--size-34);
        margin: var(--spacing-14) 0 0 var(--spacing-40);
        //background-image: url('@/assets/images/switch_bg.svg');
        background-size: cover;
        background-repeat: no-repeat;

        span {
          font-size: var(--font-size-13);
          color: #ccc;
          font-family: 'CN Heavy';
          // -webkit-text-stroke: 1px #000000;
          margin-left: var(--spacing-16);
        }

        .el-switch {
          margin-left: var(--spacing-20);
          --el-switch-on-color: rgb(145, 188, 0);
          --el-switch-off-color: rgba(0, 0, 0, 0);
          font-family: 'CN Heavy';

          .custom-active-action {
            width: var(--size-22);
            height: var(--size-22);
          }

          // &.is-checked {
          //   color: #000000;
          // }
        }

        ::v-deep(.el-switch__core) {
          border-radius: var(--spacing-10);
          height: var(--size-20) !important;
        }
      }
    }
    .now-checked {
      color: #fff;
      font-size: 16px;
      padding-top: 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 470px;
      p {
        font-size: 18px;
        color: #fff;
      }
    }
    .font_color {
      color: #8d8b8b;
    }
    .color_blue {
      color: #00c3ff;
    }
    span{
      color: #fff;
      font-size: 16px;
    }
    .die-box {
      margin-top: 10px;
      width: 470px;
      .content-to-fade {
        display: flex;
        align-items: center;
        justify-content: space-between;
        .die-box-item {
          width: 42%;
          span {
            margin-bottom: 5px;
            display: inline-block;
          }
        }
      }
    }
    .shaft-img {
      width: 175px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      margin-left: -18px;
      img {
        width: 100%;
        height: 100%;
      }
    }
  }
}

</style>
