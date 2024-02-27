<template>
    <div class="task-label border-right bg-white text-center">
        <span class="label text-sm">BACKLOG</span>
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
        transform: rotate(270deg) translateX(-49px) translateY(-15px);
        display: block;
    }
}
</style>