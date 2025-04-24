<template>
  <div class="w-[50%]">
    <div class="relative">
      <p class="mb-1 text-gray-600 dark:text-black-400">
        Phone Number
        <span class="text-gray-400 dark:text-gray-600">(Optional)</span>
      </p>
      <div class="flex flex-row">
        <div class="flex items-center relative" v-if="form.busy">
          <spinner class="absolute left-[-21px]" />
        </div>
        <FormInput
          :form="form"
          :field="'phone'"
          class="w-[300px]"
          :placeholder="'--'"
          :noBorder="true"
          :noPadding="true"
          @change="updateProfile"
          type="number"
        ></FormInput>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted } from 'vue'
import { Spinner } from 'flowbite-vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//type
import type { Profile } from '@/types/Profile/Profile'

//relative components
import FormInput from '@/views/Organization/children/TeamMembers/children/Detail/components/FormInput.vue'

//store
import { profileStore } from '@/stores/profile'

const props = defineProps({
  profile: {
    type: Object as PropType<Profile>
  }
})

const form = ref<Form>(
  new Form({
    phone: ''
  })
)

function updateProfile() {
  profileStore().patch(props.profile?.profile_id || 0, form.value).then(() => {
    useToast().success('Phone has been updated successfully.',{position: 'top-right'})
  })
}

onMounted(async () => {
  form.value.fill(props.profile)
})
</script>
