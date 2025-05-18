<template>
    <Draggable class="draggable-list" handle=".drag-objective_key_result" :sort="false" :list="objectiveKeyResults"
        itemsNoMarginBottom hideHandle :group="sortGroup" dragButtonTop="20px">
        <template v-slot:body="{ item }">
            <div class="drag-objective_key_result cursor-grab">
                <div class="__item border rounded bg-white hover-shadow relative dark:bg-black-700 dark:border-gray-600">
                    <div class="flex items-center px-2 py-1 border-b dark:border-b-gray-600">
                        <div class="mr-2">
                            <ObjectiveIcon v-tippy="'Objective'" />
                        </div>
                        <div class="grow dark:text-white">
                            {{ item.goal }}
                        </div>
                    </div>
                    <div class="flex px-2 pb-1">
                        <div class="mr-2 pt-2">
                            <KeyResultIcon v-tippy="'Key Result'" />
                        </div>
                        <div class="grow dark:text-white" v-html="item.outcome"></div>
                    </div>
                </div>
            </div>
        </template>
    </Draggable>
</template>
<script>
// common components
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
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
        Draggable,
        ObjectiveIcon,
        KeyResultIcon
    },
    computed: {
        objectiveKeyResults() {
            return [this.objectiveKeyResult]
        },
        sortGroup() {
            return { name: 'okr', pull: 'clone', put: false }
        },
    },
    methods: {
        generateXFactors() {
            this.$emit('generateXFactors', this.objectiveKeyResult)
        },
    },
}
</script>