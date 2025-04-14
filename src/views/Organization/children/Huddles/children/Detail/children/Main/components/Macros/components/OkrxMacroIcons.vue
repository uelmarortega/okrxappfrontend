<template>
    <div ref="okrxMacroIcons" class="flex w-full items-center justify-center">
        <div>
            <div class="p-2 cursor-pointer" @click="handleChange('template')" v-tippy="{ content: 'Templates', placement: 'left' }">
                <Templates :is-active="route.query.sub === 'template'" :class="route.query.sub === 'template' ? 'primary white' : 'gray'" :width="20" />
            </div>
            <div class="p-2 cursor-pointer" @click="handleChange('comment')" v-tippy="{ content: 'OKRx Comments', placement: 'left' }">
                <Fa :icon="['fas', 'comment']" class="text-lg"
                 :class="[{'text-primary dark:text-white':route.query.sub === 'comment'},{'text-gray-800 dark:text-black-400':route.query.sub !== 'comment'}]"/>
            </div>
            <div class="p-2 cursor-pointer"  @click="handleChange('parking_lot')" v-tippy="{ content: 'Parking Lot', placement: 'left' }">
                <ParkingLot :is-active="route.query.sub === 'parking_lot'" :class="route.query.sub === 'parking_lot' ? 'primary white' : 'gray'"/>
            </div>
           
        </div>
    </div>
</template>
<script setup lang="ts">
//npm dependencies
import { ref } from 'vue'
import { useRoute } from 'vue-router';
import { onClickOutside } from '@vueuse/core';

//related icons default
import Templates from '@/components/atomic-design/atoms/icons/macro/Templates.vue'
import ParkingLot from '@/components/atomic-design/atoms/icons/macro/ParkingLot.vue'

defineProps({
    okrxSubquery: {
        type: String,
        required: true
    },
})

const emits = defineEmits(['update:okrxSubquery'])

const route = useRoute()

const selectedPanel = ref<any>('')

const okrxMacroIcons = ref<HTMLElement | null>(null)

function handleChange(data:string){
    selectedPanel.value = data
    emits('update:okrxSubquery', data)
}

onClickOutside(okrxMacroIcons, () => {
    if(route.query.sub !== selectedPanel.value){
        selectedPanel.value = ''
    }
})

</script>