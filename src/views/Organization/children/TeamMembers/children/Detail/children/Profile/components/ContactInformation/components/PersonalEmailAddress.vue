<template>
  <div class="w-[50%] relative">
    <div class="mb-1 text-gray-600 dark:text-black-400">
      Personal Email Address <span class="text-gray-400 dark:text-gray-600">(Optional)</span>
    </div>
    <div class="flex flex-row">
      <div class="flex items-center relative" v-if="form.busy">
        <spinner class="absolute left-[-21px]" />
      </div>
      <FormInput
        :form="form"
        :field="'personal_email'"
        class="w-[300px]"
        :placeholder="'--'"
        :noBorder="true"
        :noPadding="true"
        @change="updateProfile"
      ></FormInput>
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted } from 'vue'
import { Spinner } from 'flowbite-vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//relative components
import FormInput from '../../../../../components/FormInput.vue'

//type
import type { Profile } from '@/types/Profile/Profile'

//store
import { profileStore } from '@/stores/profile'

const props = defineProps({
  profile: {
    type: Object as PropType<Profile>
  }
})

const form = ref<Form>(
  new Form({
    personal_email: ''
  })
)

function updateProfile() {
  profileStore().patch(props.profile?.profile_id || 0, form.value).then(() => {
    useToast().success('Personal email has been updated successfully.',{position: 'top-right'})
  })
}

onMounted(async () => {
  form.value.fill(props.profile)
})
</script>
