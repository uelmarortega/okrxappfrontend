<template>
  <div class="w-[50%] relative">
    <p class="mb-1 text-gray-600 dark:text-black-400">
      Mobile Number
      <span class="text-sm text-gray-400 dark:text-gray-600">(press enter to update)</span>
    </p>
    <div class="flex flex-row">
      <div class="flex items-center relative" v-if="form.busy">
        <spinner class="absolute left-[-21px]" />
      </div>
      <VueTelInput
        :preferredCountries="['US', 'AU', 'ID', 'PH']"
        v-model="form.mobile_number"
        mode="international"
        styleClasses="dark:!bg-black-600 rounded"
        :inputOptions="{styleClasses: 'dark:!bg-black-600 dark:text-white dark:hover:!bg-black-600'}"
        class="vue-tel-input"
        autoFormat
        validCharactersOnly
        style="box-shadow: none; outline: none"
        @enter="updateProfile"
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
// @ts-ignore
import { VueTelInput } from 'vue-tel-input'
import 'vue-tel-input/vue-tel-input.css'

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
    mobile_number: ''
  })
)

const initialValue = () => {
  if (props.profile?.mobile_number === null) {
    form.value.mobile_number == ''
  } else {
    form.value.fill(props.profile)
  }
}

function updateProfile() {
  profileStore().patch(props.profile?.profile_id || 0, form.value).then(() => {
    useToast().success('Mobile has been updated successfully.',{position: 'top-right'})
  }).catch(() => {
    useToast().error('Phone number formatted incorrectly.',{position: 'top-right'})
  })
}

onMounted(async () => {
  initialValue()
})
</script>
<style lang="scss" scoped>
.vue-tel-input {
  width: 280px;
  height: 30px;
  border: none;
}
</style>

<style lang="scss">
.dark .vti__dropdown-list {
  border-color: #787E95;
  background-color: #4b5563;
  color: #ffffff;
}

.dark .vti__dropdown {
  &:hover {
    background: #4b5563;
  }
}

.dark .open {
  background: #4b5563;
}

.dark .vti__dropdown-item.highlighted {
  background-color: #374151;
}
</style>
