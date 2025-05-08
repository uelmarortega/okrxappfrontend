<template>
  <div>
    <div class="content text-left">
      <div class="relative grow flex flex-col !sm:items-center !sm:justify-center lg:flex-row lg:justify-center">
        <div class="mb-3 !w-[450px] !sm:w-full  lg:pr-2">
          <label class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">Leader</label>
          <!-- @vue-ignore -->
          <ParticipantItem :winWinReport="winWinReport" :user="leader" role="Leader" :form="form"
            :acknowledged="acknowledged" class="mt-3"
            @updateAcknowledgement="emits('updateAcknowledgement', leader.user_id, acknowledgedLeader)" />
        </div>
        <div class="mb-3 !w-[450px] !sm:w-full  lg:pl-2">
          <label class="text-[.875rem] leading-normal text-gray-600 font-normal dark:text-black-400">Team Member</label>
          <!-- @vue-ignore -->
          <ParticipantItem :winWinReport="winWinReport" :user="member" role="Member" :form="form"
            :acknowledged="acknowledged" class="mt-3"
            @updateAcknowledgement="emits('updateAcknowledgement', member.user_id, acknowledgedMember)" />
        </div>
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';
import type { Acknowledgement } from '@/types/Acknowledgement/Acknowledgement'
import type { User } from '@/types/User/User';

// relative components
import ParticipantItem from './components/ParticipantItem.vue'

const props = defineProps({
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
    type: Array as PropType<Acknowledgement[]>,
  },
  form: {
    type: Object,
    required: true
  },
})

const emits = defineEmits(['storeAcknowledgement', 'updateAcknowledgement'])

const acknowledgedLeader = computed(() => props.acknowledged?.find((entry: any) => entry.user_id === props.leader?.user_id)?.acknowledgement_id || null)
const acknowledgedMember = computed(() => props.acknowledged?.find((entry: any) => entry.user_id === props.member?.user_id)?.acknowledgement_id || null)

</script>