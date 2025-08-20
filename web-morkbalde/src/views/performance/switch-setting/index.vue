<template>
    <div class="switch-box">
        <div class="switch-item-box fade-in">
            <p style="font-size: 18px; margin: 0;">当前已选：</p>
            <span class="select-switch-data">1个按键</span>
            <div class="switch-content-box">
                <div
                    class="switch-item"
                    :class="idx === switchItem ? 'is-active' : ''"
                    v-for="(item, idx) in ttcAxis"
                    :key="item"
                    @click="handleSaveAxis(item.axis_id, idx)"
                >
                    <p :style="{ backgroundColor: item.axis_color || '#fff' }" class="line"></p>
                    <div :style="{ backgroundColor: item.axis_color || '#fff' }">{{ 'T' + idx }}</div>
                    <p style="font-size: 16px;">{{ item.axis_name }}</p>
                    <span class="switch-button" :selected-id="item.axis_id">替换轴体</span>
                </div>
            </div>
        </div>
        <div class="line-y"></div>
        <div class="switch-item-box fade-in">
            <p style="font-size: 18px; margin: 0;">轴体列表：</p>
            <span class="select-switch-data">已绑定类型：TTC万磁王、万磁王RGB、天王轴</span
            >
            <div class="switch-content-box">
                <div class="select-switch-item" v-for="(item,index) in selectAxis">
                    <div :style="{backgroundColor: item.axis_color}">{{ 'T' + index }}</div>
                    <p>{{ item.axis_name }}</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>

const switchItem = ref();
const ttcAxis = [
    {
        axis_id: 1,
        axis_name: "天王轴",
        axis_color: "#2bc2bd"
    },
    {
        axis_id: 1,
        axis_name: "万磁王RGB",
        axis_color: "#a04444"
    },
    {
        axis_id: 1,
        axis_name: "TTC万磁王",
        axis_color: "#c5ff6e"
    },
    {
        axis_id: 1,
        axis_name: "天王轴",
        axis_color: "#2bc2bd"
    },
    {
        axis_id: 1,
        axis_name: "万磁王RGB",
        axis_color: "#a04444"
    },
    {
        axis_id: 1,
        axis_name: "TTC万磁王",
        axis_color: "#c5ff6e"
    },
]
const selectAxis = [
    {
        axis_id: 1,
        axis_name: "天王轴",
        axis_color: "#2bc2bd"
    },
    {
        axis_id: 1,
        axis_name: "万磁王RGB",
        axis_color: "#a04444"
    },
    {
        axis_id: 1,
        axis_name: "TTC万磁王",
        axis_color: "#c5ff6e"
    }
]

const handleSaveAxis = async (id, idx) => {
  switchItem.value = idx;
};
</script>

<style scoped lang="scss">
    .switch-box {
        display: flex;
        .line-y {
            width: 1px;
            background-color: #404040; 
            height: auto;
            margin: var(--spacing-55) var(--spacing-60) 0
        }
        .switch-item-box {
            width: 50%;
            color: #fff;
            .select-switch-data {
                color: #00c3ff; 
                font-size: 16px;
            }
            .switch-content-box {
                display: flex;
                flex-wrap: wrap;
                margin-top: 10px;
                justify-content: space-between;

                .switch-item {
                    width: 42%;
                    display: flex;
                    align-items: center;
                    background-image: url('@/assets/images/axis_switch_bg.svg');
                    //background-size: cover;
                    background-repeat: no-repeat;
                    margin: 18px 0;
                    padding-right: 15px;
                    height: 42px;
                    background-size: contain;
                    cursor: pointer;
                    transition: transform 0.3s ease;
                    
                    &:hover {
                        transform: scale(1.05);
                        background-image: url('@/assets/images/select_axis_switch.svg');
                    }
                    .switch-button {
                        font-size: 12px;
                        padding: 2px 10px;
                        background-color: #232121;
                        border-radius: 10px;
                        margin-left: auto;
                    }
                    .line {
                        width: 2px;
                        display: block;
                        display: block;
                        height: 100%;
                    }
                    div {
                        color: #000;
                        font-size: 12px;
                        margin: 6px 10px;
                        padding: 3px 5px;
                    }
                }
                .select-switch-item {
                    width: 26%;
                    display: flex;
                    align-items: center;
                    margin: 18px 0;
                    height: 60px;
                    background-image: url('@/assets/images/select_switch_bg.svg');
                    background-size: contain;
                    background-repeat: no-repeat;
                    transition: transform 0.3s ease;
                    cursor: pointer;

                    &:hover {
                        transform: scale(1.05);
                        background-image: url('@/assets/images/select_switch.svg');
                    }
                    div {
                        font-size: 14px;
                        margin: 6px 10px;
                        padding: 4px 6px;
                        color: #000;
                    }
                    p {
                        font-size: 16px;
                    }
            }
            .is-active {
                    background-image: url('@/assets/images/select_axis_switch.svg');
                    &:hover {
                        background-image: url('@/assets/images/select_axis_switch.svg');
                    }
            }
            }
        }
    }
</style>
