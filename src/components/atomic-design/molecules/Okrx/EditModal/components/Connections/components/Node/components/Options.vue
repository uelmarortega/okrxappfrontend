<template>
    <div v-if="isShowDeleteButton ||isShowButton " class="bg-white relative rounded-b-md px-2 border-top-0 border-collapse shadow-sm flex items-center justify-end dark:bg-black-800 dark:border-none" :class="[{'border border-t-0 border-blue-500': isSelected},{'border-transparent': !isSelected}]">
        <Fa v-tippy="'Add Contributor'" :icon="['fal', 'plus']" v-if="isShowButton" class="text-sm py-2 px-1 cursor-pointer dark:text-black-400" @click="$emit('addContributor', true)"/>
        <Fa v-tippy="'Remove Contribution'" :icon="['fal', 'trash-alt'] " v-if="isShowDeleteButton" class="text-sm px-1 py-2  cursor-pointer dark:text-black-400" @click="removeContributor"/>
    </div>
        <DisconnectModal ref="removeModal" @close-disconnect-modal="$emit('clickedOptions', false)" :okrx="okrx"/>
</template>
<script setup lang="ts">
//npm
import { computed, ref, type PropType } from 'vue';
//type
import type { Okrx } from '@/types/Okrx/Okrx';
//store
import { contributingScoreboardStore } from '@/stores/okrx/contributing_scoreboard';
//related component
import DisconnectModal from './DisconnectModal.vue';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})

const emits = defineEmits(['addContributor','clickedOptions'])

const removeModal = ref()




const isSelected = computed(() => {
    if(contributingScoreboardStore().selected_scoreboard){
        return props.okrx.okrx_id === contributingScoreboardStore().selected_scoreboard.okrx_id
    }else{
        return props.okrx.okrx_id === contributingScoreboardStore().canvas_starting_point.okrx_id
    }
   
})
console.log(isSelected.value)
const isShowDeleteButton = computed(() => {
    return props.okrx.recipient_count > 0
})

const isShowButton = computed(() => {
    return props.okrx.contributors_count > 0
})

function removeContributor(){
    emits('clickedOptions',true)
    removeModal.value.show()
}

</script>