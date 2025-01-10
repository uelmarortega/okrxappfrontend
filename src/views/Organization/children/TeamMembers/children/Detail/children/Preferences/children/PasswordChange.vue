<template>
  <div class="w-full mb-4" v-permission="'Team Members.update-own'">
    <p class="sub-content-label font-semibold text-[15px]">Update Password</p>
    <span class="text-gray-600"
      >You will be logged out from the HuddleBoard once the update is confirmed.</span
    >
    <div class="w-1/2 mt-5">
      <form
        class="mx-auto w-full"
        @submit.prevent="submitPasswordForm"
        @keydown="form.onKeydown($event)"
      >
        <div class="w-full mb-3">
          <label class="mb-1 text-gray-600">Current password</label>
          <FormInput
            :form="form"
            :field="'current_password'"
            class="mt-1 w-[420px]"
            :size="'sm'"
            :type="'password'"
          />
        </div>
        <div class="w-full mb-3">
          <label class="mb-1 text-gray-600">New password</label>
          <FormInput
            :form="form"
            :field="'new_password'"
            class="mt-1 w-[420px]"
            :size="'sm'"
            :type="'password'"
          />
        </div>
        <div class="w-full mb-3">
          <label class="mb-1 text-gray-600">Confirm new password</label>
          <FormInput
            :form="form"
            :field="'new_password_confirmation'"
            class="mt-1 w-[420px]"
            :size="'sm'"
            :type="'password'"
          />
        </div>

        <div class="mt-4">
          <div class="text-left">
            <button
              type="submit"
              class="px-4 py-2 border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white rounded cursor-pointer"
              :disabled="form.busy"
            >
              <span v-if="form.busy"> <spinner class="inline-block mr-2" /> Saving... </span>
              <span v-else>Save</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//type
import type { Profile } from '@/types/Profile/Profile'

//components
import FormInput from '../../../components/FormInput.vue'

//store
import { authStore } from '@/stores/auth'
import { profileStore } from '@/stores/profile'

const props = defineProps({
  profile: {
    type: Object as PropType<Profile>,
    required: true
  }
})

//data
const form = ref<Form>(
  new Form({
    current_password: '',
    new_password: '',
    new_password_confirmation: ''
  })
)

//method
const submitPasswordForm = () => {
  if (authStore().user_id === props.profile?.user_id) {
    profileStore()
      .changePassword(authStore().user?.user_id || 0, form.value)
      .then(() => {
        console.log('Password change successfully.')
        setTimeout(() => {
          logout()
        }, 4000)
      })
  } else {
    useToast().error('Only the user has the ability to edit their own password.',{position: 'top-right'})
  }
}

async function logout() {
  authStore()
    .logout()
    .then(() => {
      window.location.href = '/'
    })
}
</script>
