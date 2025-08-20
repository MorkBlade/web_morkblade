<template>
  <Tabs :TabMenu=menu @change="changeMenu" />
  <div>
    <contentNav :navArry=navdata.arr />
    <keylighting v-if="!clickItem" />
    <!-- <quickTrigger v-if="!clickItem" />
    <switchSetting v-if="clickItem === 1" />
    <keyCalibration v-if="clickItem === 2" /> -->
  </div>
</template>

<script setup>
    import Tabs from '@/components/Tabs.vue'
    import contentNav from './components/content-nav.vue'
    import { reactive } from 'vue';
    import keylighting from './key-lighting/index.vue';
    /* import switchSetting from './switch-setting/index.vue';
    import keyCalibration from './key-calibration/index.vue'; */
    const menu = ['按键灯效', '自定义灯效', '高级设置']
    const navdata = reactive({
        arr:[
            {name:'灯效设定:', width:'200px'},
            {name:'颜色预设:', width:'200px'},
            {name:'灯光效果:', width:'200px'},
            {name:'自定义颜色:', width:'200px'}
        ]
    })
    const clickItem = ref(0);
    const changeMenu = (idx) => {
        clickItem.value = idx;
        console.log(idx)
        if (idx == 2) {
            navdata.arr = [
                {name:'色温调整:', width:'200px'},
                {name:'灯位控制:', width:'200px'},
            ]
        } else {
            navdata.arr = [
                {name:'灯效设定:', width:'200px'},
                {name:'颜色预设:', width:'200px'},
                {name:'灯光效果:', width:'200px'},
                {name:'自定义颜色:', width:'200px'}
            ]
        }
    console.log(clickItem.value)
  }
</script>

<style scoped>
</style>
