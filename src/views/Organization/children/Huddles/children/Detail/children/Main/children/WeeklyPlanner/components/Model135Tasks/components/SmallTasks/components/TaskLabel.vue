<template>
    <div class="task-label border-right bg-white text-center">
        <img :src="asset('/images/huddleboard/tasks/5-small.png')">

        <span class="label text-sm text-nowrap">5 SMALL</span>
    </div>
</template>
<style lang="scss" scoped>
.task-label {
    position: absolute;
    height: 100%;
    width: 30px;
    left: 0px;
    .label {
        position: absolute;
        transform: rotate(270deg) translateX(-53px) translateY(-12px);
        display: block;
    }
}
</style>