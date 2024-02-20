<template>
    <div class="task-label border-right bg-white text-center">
        <Icon1Big class="inline-block"/>

        <span class="label text-sm text-nowrap">1 BIG</span>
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