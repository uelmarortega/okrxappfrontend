<template>
  <div class="relative" role="group">
    <label class="mb-1 text-gray-600 dark:text-black-400">Birthday</label>
    <div class="flex flex-row">
      <div class="flex items-center relative">
        <spinner class="absolute left-[-21px]" v-if="showSpinner" />
      </div>
      <div class="flex items-center row mx-n1" v-if="editBirthdate">
        <BirthMonth
          :profile="profile"
          :onShowSpinner="changeSpinnerState"
          :onUpdateValueMonth="changeBirthMonth"
        />
        <BirthDay
          :profile="profile"
          :onShowSpinner="changeSpinnerState"
          :onUpdateBirthDay="changeBirthDay"
        />
        <BirthYear
          :profile="profile"
          :onShowSpinner="changeSpinnerState"
          :onUpdateValueYear="changeBirthYear"
        />
        <Fa
          :icon="['fal', 'xmark']"
          class="ml-2 fa-lg point-this mt-1 dark:text-black-400"
          @click="editBirthdate = false"
        />
      </div>
      <div v-else @click="editBirthdate = true">
        <FormInput
          class="w-[250px] h-9 mt-2"
          :form="birthDate"
          :field="'birthDate'"
          :placeholder="'--Please select birthdate--'"
          :noBorder="true"
          :noPadding="true"
        />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
//npm dependencies
import { type PropType, ref, computed } from 'vue'
import { Spinner } from 'flowbite-vue'

//relative components
import FormInput from '../../../../../../components/FormInput.vue'
import BirthMonth from './components/BirthMonth.vue'
import BirthDay from './components/BirthDay.vue'
import BirthYear from './components/BirthYear.vue'

//type
import type { Profile } from '@/types/Profile/Profile'

const props = defineProps({
  profile: {
    type: Object as PropType<Profile>,
    required: true
  }
})

const birthYear = ref(null)
const birthMonth = ref(null)
const birthDay = ref(null)

function changeBirthYear(value: any) {
  birthYear.value = value
}
function changeBirthMonth(value: any) {
  birthMonth.value = value
}

function changeBirthDay(value: any) {
  birthDay.value = value
}
const showSpinner = ref(false)

const editBirthdate = ref(false)

const birthDate = computed(() => {
  return props.profile?.birth_month && props.profile.birth_day && props.profile.birth_year
    ? {
        birthDate: `${birthMonth.value ? birthMonth.value : props.profile?.birth_month}/${
          birthDay.value ? birthDay.value : props.profile?.birth_day
        }/${birthYear.value ? birthYear.value : props.profile?.birth_year}`
      }
    : { birthDate: '' }
})

function changeSpinnerState(value: any) {
  showSpinner.value = value
}
</script>
