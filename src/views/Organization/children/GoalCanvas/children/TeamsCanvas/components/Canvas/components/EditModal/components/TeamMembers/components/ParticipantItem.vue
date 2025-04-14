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
             :model-value="form.role"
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
import {computed, onMounted, ref } from 'vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';
//store
import { authStore } from '@/stores/auth';
import { huddleUserStore } from '@/stores/huddle/huddle_user';
import { userStore } from '@/stores/user';
//component
import FormSelect from '@/views/Organization/children/TeamMembers/children/Detail/components/FormSelect.vue';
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
    { name: '--', value: '--' },
    { name: 'Leader', value: 'leader' },
    { name: 'Secondary Leader', value: 'secondary_leader' },
    { name: 'Member', value: 'member' },
   { name: 'Observer', value: 'observer' },
  ])

  const form = ref<Form>(
    new Form({
        role: null
    })
  )
  
  function changeRoleAction(value:any) {
    if(value.for === 'participant_role'){
        form.value.role = value.value
        huddleUserStore().patch(
            Number(props.participant.huddle_user_id),
            form.value
        ).then(() => {
            props.participant.role = value.value
            useToast().success('Member role changed to '+value.value,
                {position: 'top-right'})
            })
    }
  }

function removeParticipantAlert() {
  Swal.fire({
    title: 'Are you sure?',
    text: `You are about to remove ${props.participant.profile?.full_name} from this huddle group.`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    allowOutsideClick: () => !Swal.isLoading()
  }).then((action) => {
    if (action.isConfirmed) {
      huddleUserStore().delete(props.participant.huddle_user_id)
      emit('removeParticipant',props.participant.huddle_user_id)
      Swal.close()
    }
  })
}

onMounted(() => {
    form.value.role = props.participant.role
})

</script>