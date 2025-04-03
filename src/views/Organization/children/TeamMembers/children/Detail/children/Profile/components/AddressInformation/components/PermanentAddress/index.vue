<template>
  <div class="mb-6 pb-4 border-b-[1px] text-sm dark:border-b-gray-600">
    <div class="flex items-center relative">
      <label class="text-gray-800 dark:text-white" style="font-size: 15px"> Permanent Address </label>
      <div class="ml-2 flex" v-if="form.busy">
        <spinner /> <span class="text-sm ml-[1px]">Updating ...</span>
      </div>
    </div>

    <div class="w-full flex mb-3 mt-4">
      <div class="w-[50%]">
        <p class="mb-1 text-gray-600 dark:text-black-400">Unit / Bldg / Street / Village / Brgy</p>
        <FormInput
          :form="permanent_address"
          :field="'street_address'"
          :placeholder="'--'"
          :noBorder="true"
          :noPadding="true"
          class="pr-2"
          @change="updateProfile"
        ></FormInput>
      </div>

      <div class="w-[50%]">
        <p class="mb-1 text-gray-600 dark:text-black-400">Municipality / City</p>
        <FormInput
          :form="permanent_address"
          :field="'municipality_city'"
          class="w-[300px]"
          :placeholder="'--'"
          :noBorder="true"
          :noPadding="true"
          @change="updateProfile"
        ></FormInput>
      </div>
    </div>
    <div class="w-full flex mb-3">
      <ProvinceState
        :address="permanent_address"
        @changeStateValue="setPermanentStateValue"
        :forContent="'permanent_state_address'"
      />
      <div class="w-[50%]">
        <p class="mb-1 text-gray-600 dark:text-black-400">Region</p>
        <FormInput
          :form="permanent_address"
          :field="'region'"
          class="w-[300px]"
          :placeholder="'--'"
          :noBorder="true"
          :noPadding="true"
          @change="updateProfile"
        ></FormInput>
      </div>
    </div>
    <div class="w-full flex">
      <Country
        :address="permanent_address"
        :forContent="'permanent_country_address'"
        @selectedCountryOption="setPermanentCountryValue"
      />
      <div class="w-[50%]">
        <p class="mb-1 text-gray-600 dark:text-black-400">Postal Code</p>
        <FormInput
          :form="permanent_address"
          :field="'postal'"
          class="w-[300px]"
          :placeholder="'--'"
          :noBorder="true"
          :noPadding="true"
          @change="updateProfile"
        ></FormInput>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { onMounted, ref, computed } from 'vue'
import { Spinner } from 'flowbite-vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//related components
import ProvinceState from '../../components/ProvinceState.vue'
import Country from '../../components/Country.vue'
import FormInput from '@/views/Organization/children/TeamMembers/children/Detail/components/FormInput.vue'

//utility
import useMemberUtility from '@/composables/utils/useMemberUtility'

//store
import { profileStore } from '@/stores/profile'

const props = defineProps({
  // Angel, props should be camelCase
  permanentAddress: {
    type: String,
    default: null
  },
  profile_id: {
    type: Number,
    required: true
  },
  user_id: {
    type: Number,
    required: true
  }
})

const permanent_address = ref({
  street_address: '',
  municipality_city: '',
  state: '',
  country: '',
  region: '',
  postal: ''
})

const form = ref<Form>(
  new Form({
    permanent_address: ''
  })
)

const reformatPermanentAddress = computed(() => {
  if (props.permanentAddress) {
    try {
      return JSON.parse(props.permanentAddress)
    } catch (e) {
      let address = useMemberUtility().addresses.permanentAddress
      address.street_address = props.permanentAddress
      return address
    }
  } else {
    return useMemberUtility().addresses.permanentAddress
  }
})

function setPermanentStateValue(value: any) {
  if (value.for === 'permanent_state_address') {
    permanent_address.value.state = value.value
    updateProfile()
  }
}

function setPermanentCountryValue(value: any) {
  console.log(value)
  if (value.for === 'permanent_country_address') {
    permanent_address.value.country = value.value
    updateProfile()
  }
}

function updateProfile() {
  form.value.permanent_address = JSON.stringify(permanent_address.value)
  profileStore().patch(props.profile_id, form.value).then(() => {
    useToast().success('Permanent address has been updated successfully.',{position: 'top-right'})
  })
}

onMounted(async () => {
  Object.assign(permanent_address.value, reformatPermanentAddress.value)
})
</script>
