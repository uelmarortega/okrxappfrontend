<template>
  <div>
    <div class="content text-left">
      <div class="relative grow flex flex-col !sm:items-center !sm:justify-center lg:flex-row lg:justify-center">
        <div class="mb-3 !w-[450px] !sm:w-full  lg:pr-2">
          <label class="text-[.875rem] leading-normal text-gray-600 font-normal">Leader</label>
          <!-- @vue-ignore -->
          <ParticipantItem :winWinReport="winWinReport" :user="leader" role="Leader" :form="form"
            :acknowledged="acknowledged" class="mt-3" @updateAcknowledgement="emits('updateAcknowledgement')" />
        </div>
        <div class="mb-3 !w-[450px] !sm:w-full  lg:pl-2">
          <label class="text-[.875rem] leading-normal text-gray-600 font-normal">Team Member</label>
          <!-- @vue-ignore -->
          <ParticipantItem :winWinReport="winWinReport" :user="member" role="Member" :form="form"
            :acknowledged="acknowledged" class="mt-3" @updateAcknowledgement="emits('updateAcknowledgement')" />
        </div>
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';
import type { User } from '@/types/User/User';

// relative components
import ParticipantItem from './components/ParticipantItem.vue'

defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  member: {
    type: Object as PropType<User>,
  },
  leader: {
    type: Object as PropType<User>,
  },
  acknowledged: {
    type: Object
  },
  form: {
    type: Object,
    required: true
  },
})

const emits = defineEmits(['storeAcknowledgement', 'updateAcknowledgement'])

</script>