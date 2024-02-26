<template>
    <div class="task-label border-right bg-white text-center">
        <Icon5Small class="inline-block" />

        <span class="label text-sm whitespace-nowrap">5 SMALL</span>
    </div>
</template>
<script setup lang="ts">
// common components
import Icon5Small from '@/components/atomic-design/atoms/icons/task/5small.vue'

</script>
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