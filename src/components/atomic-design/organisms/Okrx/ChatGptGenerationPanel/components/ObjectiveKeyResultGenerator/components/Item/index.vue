<template>
    <div class="__item border rounded bg-white hover:shadow">
        <div class="flex px-2 py-1 border-b">
            <div class="mr-2 pt-1">
                <ObjectiveIcon v-tippy="'Objective'" />
            </div>
            <div class="grow">
                {{objectiveKeyResult.goal}}
            </div>
        </div>
        <div class="flex px-2 pb-1">
            <div class="mr-2 pt-2">
                <KeyResultIcon v-tippy="'Key Result'" />
            </div>
            <div class="grow">
                {{objectiveKeyResult.outcome}}
            </div>
        </div>
        <div class="generate-xfactor-btn-container p-2">
            <button @click="generateXFactors" class="bg-primary text-white rounded px-3 py-2" v-tippy="'Generate XFactors'">
                <Fa :icon="['fal', 'arrow-right']"/>
            </button>
        </div>
    </div>
</template>
<script>
// common components
import ObjectiveIcon from '@/components/atomic-design/atoms/icons/okrx/Objective.vue'
import KeyResultIcon from '@/components/atomic-design/atoms/icons/okrx/KeyResult.vue'

export default {
    props: {
        objectiveKeyResult: {
            type: Object,
            required: true
        }
    },
    components: {
        ObjectiveIcon,
        KeyResultIcon,
    },
    methods: {
        generateXFactors() {
            this.$emit('generateXFactors', this.objectiveKeyResult)
        },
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