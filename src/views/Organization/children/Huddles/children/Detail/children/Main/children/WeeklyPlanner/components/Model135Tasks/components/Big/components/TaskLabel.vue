<template>
    <div class="task-label border-r bg-white text-center dark:bg-black-800 dark:border-r-gray-600">
        <Icon1Big class="inline-block"/>

        <span class="label text-sm text-nowrap dark:text-black-400">1 BIG</span>
    </div>
</template>
<script setup lang="ts">

// common components
import Icon1Big from '@/components/atomic-design/atoms/icons/task/1big.vue'

</script>
<style lang="scss" scoped>
.task-label {
    position: absolute;
    height: 100%;
    width: 30px;
    left: 0px;
    .label {
        position: absolute;
        transform: rotate(270deg) translateX(-10px) translateY(0px);
        display: block;
    }
}
</style>