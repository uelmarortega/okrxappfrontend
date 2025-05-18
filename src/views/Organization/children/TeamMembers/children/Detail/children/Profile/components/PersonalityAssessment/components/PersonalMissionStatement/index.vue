<template> 
    <div class="flex flex-col relative text-sm">
        <label class="text-gray-600 mb-3 dark:text-black-400">Personal Mission Statement</label>
        <div class="flex flex-row">
            <div class="flex relative" v-if="isSpinner">
                <spinner class="absolute left-[-21px] top-[8px]" />
            </div>
            <EditPersonalMissionStatement 
                :personal-mission-statement="personalMissionStatement" 
                :user-id="userId" v-if="personalMissionStatement"
                @showSpinner="isSpinner = true"
                @hide-spinner="isSpinner = false"
                 />
            <AddPersonalMissionStatement :user-id="userId"
            @showSpinner="isSpinner = true"
            @hideSpinner="isSpinner = false"
            v-else/>
         
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'

//relative components
import EditPersonalMissionStatement from './components/EditPersonalMissionStatement.vue'
import AddPersonalMissionStatement from './components/AddPersonalMissionStatement.vue'

//type
import type { MissionStatement } from '@/types/Profile/MissionStatement'

defineProps({
  personalMissionStatement: {
    type: Object as PropType<MissionStatement>,
    default: null
  },
  userId: {
    type: Number,
    default: null
  }
})

const isSpinner = ref(false)
</script>
<style scoped>
.custom-style {
  background-color: transparent;
  border: none;
  border-radius: 5px;
}
.custom-style:hover {
  background-color: ghostwhite;
}
.custom-style:focus {
  border-color: #4D11F6; /* Change the border color when in focus */
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25); /* Add a shadow when in focus */
}
</style>
