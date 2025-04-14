<template>
  <div class="mb-6">
    <label class="mb-1 text-gray-600 dark:text-black-400">Position</label>
    <div class="flex flex-row">
      <div class="flex items-center relative" v-if="form.busy">
        <spinner class="absolute left-[-21px] bottom-2" />
      </div>
      <FormInput
        class="mt-1 w-[200px]"
        :form="form"
        :field="'role'"
        :placeholder="'--'"
        :noBorder="true"
        :noPadding="true"
        @change="updateProfile"
        :readonly="!usePermission().hasPermission('Team Members.update-all')"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted } from 'vue'
import { Spinner } from 'flowbite-vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//related components
import FormInput from '../../../../../../../components/FormInputVersionTwo.vue'

//type
import type { Profile } from '@/types/Profile/Profile'

//store
import { profileStore } from '@/stores/profile'

//use
import usePermission from '@/composables/usePermission'

const props = defineProps({
  profile: {
    type: Object as PropType<Profile>,
    default: null
  }
})

const form = ref<Form>(
  new Form({
    role: ''
  })
)

function updateProfile() {
  profileStore().patch(props.profile.profile_id, form.value).then(() => {
      useToast().success('Position has been updated successfully.',{position: 'top-right'})
    }).catch(() => {
      useToast().error('Error in updating the field.',{position: 'top-right'})
    })
}

onMounted(async () => {
  form.value.fill(props.profile)
})
</script>
