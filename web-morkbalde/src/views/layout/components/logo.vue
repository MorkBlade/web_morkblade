<template>
  <div class="logo-box">
    <img class="logo-img" :src="logoIcon" alt="" />
  </div>
</template>

<script setup>
import logoIcon from '@/assets/images/LOGO.svg';

</script>

<style scoped lang="scss">
.logo-box {
  display: flex;
  justify-content: center;
  align-content: center;
  margin-left: calc(var(--spacing-100) * -1);
  // flex: 1;

  .logo-img {
    width: calc(var(--size-200) + var(--size-7));
    height: var(--size-22);
    margin-top: var(--spacing-20);
    margin-left: var(--spacing-30);
  }

  .bar-img {
    width: var(--size-4);
    height: var(--size-22);
    margin: var(--spacing-26) var(--spacing-15);
  }

  span {
    margin-top: var(--spacing-21);
    font-family: 'Ridenation';
    font-size: var(--font-size-18);
    color: #ffffff;
  }

  ::v-deep(.el-select) {
    width: 100%;
    max-width: var(--size-260);
  }

  ::v-deep(.el-select__wrapper) {
    // width: 200px !important;
    // max-width: 260px;
    height: 100%;
    box-shadow: none;
    background-color: transparent;
    display: flex;
    align-items: center;
    justify-content: center;

    span {
      font-family: 'Ridenation';
      font-size: var(--font-size-18);
      color: #ffffff;
    }
  }
}
</style>
