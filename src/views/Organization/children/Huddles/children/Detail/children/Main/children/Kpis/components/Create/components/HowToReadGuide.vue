<template>
  <div class="flex justify-center py-3">
    <div class="text-center text-muted dark:text-black-400 mr-3">
      <div class="target-line"></div>
      Target Values
    </div>
    <div class="text-center text-muted dark:text-black-400">
      <div class="progress-line">
        <div></div>
        <div></div>
        <div></div>
      </div>
      Progress Line
    </div>
  </div>
</template>
<style lang="scss" scoped>
.target-line {
  width: 100px;
  height: 3px;
  background: #4D11F6;
}

.progress-line {
  position: relative;
  height: 3px;
  width: 100px;

  div:nth-child(1) {
    position: absolute;
    width: 33px;
    height: 3px;
    background: #34D188;
  }

  div:nth-child(2) {
    position: absolute;
    left: 33px;
    width: 33px;
    height: 3px;
    background: #f6c23e;
  }

  div:nth-child(3) {
    position: absolute;
    left: 66px;
    width: 33px;
    height: 3px;
    background: #FF4E66;
  }
}
</style>