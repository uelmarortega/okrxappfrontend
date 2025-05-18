<template>
    <div class="task-label border-r bg-white text-center dark:bg-black-800 dark:border-r-gray-600">
        <Icon3Medium class="inline-block" />

        <span class="label text-sm whitespace-nowrap dark:text-black-400">3 MEDIUM</span>
    </div>
</template>
<script setup lang="ts">
// common components
import Icon3Medium from '@/components/atomic-design/atoms/icons/task/3medium.vue'
</script>
<style lang="scss" scoped>
.task-label {
    position: absolute;
    height: 100%;
    width: 30px;
    left: 0px;
    .label {
        position: absolute;
        transform: rotate(270deg) translateX(-53px) translateY(-16px);
        display: block;
    }
}
</style>