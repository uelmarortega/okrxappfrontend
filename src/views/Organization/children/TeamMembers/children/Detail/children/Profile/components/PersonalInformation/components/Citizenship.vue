<template>
  <div class="relative" role="group">
    <p class="mb-3 text-gray-600 dark:text-black-400">Citizenship</p>
    <div class="flex flex-row">
      <div class="flex items-center relative" v-if="form.busy">
        <spinner class="absolute left-[-21px]" />
      </div>
      <FormDropdown
        :options="options"
        @change:input-value="getNationalities"
        :display-icon="true"
        :display-name="'demonym'"
        @selected-option="updateProfile"
        :for="'citizenship'"
      >
        <template #selected>
          <div class="flex">
            <img
              class="mr-2 w-[22px] h-[15px]"
              :src="useMemberUtility().getSelectedNationalityFlag(form.citizenship)"
            />
            <span>{{
              form.citizenship ? form.citizenship : useMemberUtility().defaultCitizenship
            }}</span>
          </div>
        </template>
      </FormDropdown>
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted } from 'vue'
import { countries } from 'country-flags-svg'
import { Spinner } from 'flowbite-vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//utility
import useMemberUtility from '@/composables/utils/useMemberUtility'

//type
import type { Profile } from '@/types/Profile/Profile'

//related component
import FormDropdown from '../../../../../components/FormDropdown.vue'

//store
import { profileStore } from '@/stores/profile'

const options = ref<any>(countries)

const props = defineProps({
  profile: {
    type: Object as PropType<Profile>,
    required: true
  }
})

function updateProfile(value: any) {
  if (value.for === 'citizenship') {
    form.value.citizenship = value.value
    profileStore().patch(props.profile.profile_id, form.value).then(() => {
      useToast().success('Citizenship has been updated successfully.',{position: 'top-right'})
    })
  }
}

const getNationalities = (data: any) => {
  let regex = new RegExp(data, 'i')
  // Tests for a match.
  if (data != '') {
    options.value = countries.filter((country) => regex.test(country.demonym))

    return options
  }
}
const form = ref<Form>(
  new Form({
    citizenship: ''
  })
)

onMounted(async () => {
  form.value.fill(props.profile)
})
</script>
