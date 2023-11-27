<template>
  <div class="w-[50%]">
    <p class="mb-1 text-gray-600">Country</p>
    <FormDropdown
      :options="country"
      @change:input-value="getCountries"
      :display-icon="true"
      :display-name="'name'"
      @selectedOption="selectedCountry"
      :for="forContent"
    >
      <template #selected>
        <div class="flex">
          <img
            class="mr-2 w-[22px] h-[15px]"
            :src="useMemberUtility().getSelectedCountryFlag(address?.country)"
            v-if="address?.country"
          />
          <span>{{ address?.country }}</span>
        </div>
      </template>
    </FormDropdown>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { countries } from 'country-flags-svg'

//utility
import useMemberUtility from '@/composables/utils/useMemberUtility'

//related components
import FormDropdown from '../../../../../components/FormDropdown.vue'

defineProps({
  address: {
    type: Object,
    required: true
  },
  forContent: {
    type: String,
    required: true
  }
})

const country = ref<any>(countries)

const emits = defineEmits(['selectedCountryOption'])

const getCountries = (data: any) => {
  let regex = new RegExp(data, 'i')
  // Tests for a match.
  if (data != '') {
    country.value = countries.filter((country) => regex.test(country.name))
    return country
  }
}

function selectedCountry(value: any) {

  emits('selectedCountryOption', value)
}
</script>
