<template>
  <div>
    <label class="text-gray-800" style="font-size: 15px">
    <div class="flex flex-row dark:text-white">
      Present Address
      <div class="flex items-center relative" v-if="form.busy">
        <spinner class="ml-2" /> <span class="text-sm ml-[1px]">Updating ...</span>
      </div>
    </div>
  </label>
  <div class="w-full flex mb-3 mt-4">
    <div class="w-[50%]">
      <p class="mb-1 text-gray-600 dark:text-black-400">Unit / Bldg / Street / Village / Brgy</p>
      <FormInput
        :form="current_address"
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
        :form="current_address"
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
      :address="current_address"
      @changeStateValue="setPresentStateValue"
      :forContent="'present_state_address'"
    />
    <div class="w-[50%]">
      <p class="mb-1 text-gray-600 dark:text-black-400">Region</p>
      <FormInput
        :form="current_address"
        :field="'region'"
        class="w-[300px]"
        :placeholder="'--'"
        :noBorder="true"
        :noPadding="true"
        @change="updateProfile"
      ></FormInput>
    </div>
  </div>
  <div class="w-full flex mb-3">
    <Country
      :address="current_address"
      :forContent="'present_country_address'"
      @selectedCountryOption="setPresentCountryValue"
    />
    <div class="w-[50%]">
      <p class="mb-1 text-gray-600 dark:text-black-400">Postal Code</p>
      <FormInput
        :form="current_address"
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
  currentAddress: {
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

const current_address = ref({
  street_address: '',
  municipality_city: '',
  state: '',
  country: '',
  region: '',
  postal: ''
})

const form = ref<Form>(
  new Form({
    current_address: ''
  })
)

const permanentAddressForm = ref<Form>(
  new Form({
    permanent_address: ''
  })
)

const reformatCurrentAddress = computed(() => {
  if (props.currentAddress) {
    try {
      return JSON.parse(props.currentAddress)
    } catch (e) {
      let address = useMemberUtility().addresses.presentAddress
      address.street_address = props.currentAddress
      return address
    }
  } else {
    return useMemberUtility().addresses.presentAddress
  }
})

function setPresentStateValue(value: any) {
  if (value.for === 'present_state_address') {
    current_address.value.state = value.value
    updateProfile()
  }
}

function setPresentCountryValue(value: any) {
  if (value.for === 'present_country_address') {
    current_address.value.country = value.value
    updateProfile()
  }
}

function updateProfile() {
  form.value.current_address = JSON.stringify(current_address.value)
  profileStore().patch(props.profile_id, form.value).then(() =>{
    useToast().success('Present address has been updated successfully.',{position: 'top-right'})
  })
}

const copyCurrentAddress = () => {
  permanentAddressForm.value.permanent_address = JSON.stringify(current_address.value)
  profileStore().patch(props.profile_id, permanentAddressForm.value)
}

defineExpose({
  copyCurrentAddress
})

onMounted(async () => {
  Object.assign(current_address.value, reformatCurrentAddress.value)
})
</script>
