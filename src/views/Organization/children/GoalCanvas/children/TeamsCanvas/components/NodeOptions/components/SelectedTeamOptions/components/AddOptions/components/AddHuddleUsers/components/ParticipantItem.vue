<template>
    <div class="flex items-start gap-x-2 w-full p-3 border rounded-md dark:border-gray-600">
       <UserAvatar id="huddle-members" class="text-base font-semibold !text-gray-500" :size="42"
          :user="profile!" />
       <div class="w-full">
         <p class="text-gray-900 font-semibold leading-normal dark:text-white">
            {{ profile!.profile?.full_name }}
            <span class="text-gray-500 text-sm" v-if="participant.user_id === authStore().user?.user_id">
               (You)
            </span>
          </p>
          <p class="text-sm text-gray-500 dark:text-black-400">
            {{ profile!.profile?.role ?? 'Unassigned' }}
          </p>
       </div>
       <div class="w-1/2 flex justify-end">
        <div>
            <FormSelect
             :size="'sm'"
             :options="roles"
             :style="3"
             :model-value="participant.role"
             :for="'participant_role'"
             @update:modelValueFormSelect="changeRoleAction"
            ></FormSelect>
        </div>
        <div class="flex items-center">
            <Fa :icon="['fal', 'trash-alt']" class="px-4 mt-1 text-red-600" @click="removeParticipantAlert" />
        </div>
       </div>

    </div>

</template>
<script setup lang="ts">
//npm 
import {computed, ref } from 'vue'

//store
import { authStore } from '@/stores/auth';
import { userStore } from '@/stores/user';
//component
import FormSelect from '@/views/Organization/children/GoalCanvas/children/TeamsCanvas/components/Canvas/components/EditModal/components/TeamMembers/components/FormSelect.vue';
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';


const props = defineProps({
    participant:{
        type:Object,
        required:true
    }
})

const profile = computed(() => {
  return userStore().entries.find((i:any) => i.user_id === props.participant.user_id)
})

const emit = defineEmits(['removeParticipant'])

const roles = ref([
    { name: 'Leader', value: 'leader' },
    { name: 'Secondary Leader', value: 'secondary_leader' },
    { name: 'Member', value: 'member' },
    { name: 'Observer', value: 'observer' },
  ])

  function changeRoleAction(value:any) {
    if(value.for === 'participant_role'){
        props.participant.role = value.value
    }
  }

function removeParticipantAlert() {
  emit('removeParticipant', props.participant)
}

</script>