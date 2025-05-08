<template>
    <div class="__item border rounded bg-white hover:shadow relative dark:border-gray-600 dark:bg-black-600">
        <div class="flex px-2 py-1">
            <div class="mr-2 pt-1">
                <XFactorIcon v-tippy="'XFactor'" />
            </div>
            <div class="grow dark:text-white">
                <span class="capitalize">{{xFactor.verb}}</span> {{xFactor.quantity}} {{xFactor.action}}, {{xFactor.quality}}, {{xFactor.consistency}}.
            </div>
        </div>
    </div>
</template>
<script>
// common components
import XFactorIcon from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue'
export default {
    props: {
        xFactor: {
            type: Object,
            required: true
        }
    },
    components: {
        XFactorIcon
    },
}
</script>
<style lang="scss" scoped>
.__item {
    .generate-xfactor-btn-container {
        position: absolute;
        right: 0px;
        top: 0px;
        display: none;
    }

    &:hover {
        .generate-xfactor-btn-container {
            display: block;
        }
    }
}
</style>