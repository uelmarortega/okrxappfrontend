<template>
  <div class="pr-5 w-1/4" role="group">
    <label class="text-gray-600 dark:text-black-400">Name Ext.</label>
    <div class="flex flex-row">
      <div class="flex items-center relative" v-if="form.busy">
        <spinner class="absolute left-[-21px]" />
      </div>
      <FormInput
        class="mt-1"
        :form="form"
        :field="'name_extension'"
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
import FormInput from './../../../../../components/FormInput.vue'

//type
import type { Profile } from '@/types/Profile/Profile'

//store
import { profileStore } from '@/stores/profile'

const props = defineProps({
  profile: {
    type: Object as PropType<Profile>,
    required: true
  }
})

const form = ref<Form>(
  new Form({
    name_extension: ''
  })
)

function updateProfile() {
  profileStore().patch(props.profile.profile_id, form.value).then(() => {
    useToast().success('Name extension has been updated successfully.',{position: 'top-right'})
  })
}

onMounted(async () => {
  form.value.fill(props.profile)
})
</script>
