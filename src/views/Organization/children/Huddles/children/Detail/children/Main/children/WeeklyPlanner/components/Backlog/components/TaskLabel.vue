<template>
    <div class="task-label border-r bg-white text-center dark:bg-black-800 dark:border-r-gray-600">
        <span class="label text-sm dark:text-black-400">BACKLOG</span>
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