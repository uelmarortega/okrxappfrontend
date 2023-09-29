<template>
  <div>
    <div class="mb-4 pb-4 border-b-[1px] text-sm">
      <label class="text-gray-800" style="font-size: 15px">
        Present Address
      </label>

      <div class="w-full flex mb-3">
        <div class="w-[50%]">
          <p class="mb-1 text-gray-600">
            Unit / Bldg / Street / Village / Brgy
          </p>
          <FormInput :form="form" :field="field" :placeholder="'--'"></FormInput>
        </div>
        <div class="w-[50%]">
          <p class="mb-1 text-gray-600">Municipality / City</p>
          <FormInput :form="form" :field="field"  class="w-[300px]" :placeholder="'--'"></FormInput>
        </div>
      </div>
      <div class="w-full flex mb-3">
        <div class="w-[50%]">
          <p class="mb-1 text-gray-600">Province / State</p>
          <FormDropdown :options="countryState" @change:input-value="filterStates" :display-name="'name'">
              <template #selected>
                <div class="flex" >
                <span>{{  defaultState }}</span>
              </div>
              </template>
              <template #required>
                  <p
                  class="
                    mb-0
                    text-gray-600
                    font-semibold
                    text-sm text-center
                    px-3
                    py-1
                  "
                >
                  Select a country first
                </p>
              </template>
              
            </FormDropdown>
            <p
            style="color: #ff4e66"
            class="mb-0 font-bold text-sm"
          >
            States required.
          </p>
        </div>
        <div class="w-[50%]">
          <p class="mb-1 text-gray-600">Region</p>
          <FormInput :form="form" :field="field"  class="w-[300px]" :placeholder="'--'"></FormInput>
        </div>
      </div>
      <div class="w-full flex mb-3">
        <div class="w-[50%]">
          <p class="mb-1 text-gray-600">Country</p>
          <FormDropdown :options="countries" @change:input-value="getCountries" :display-icon="true" :display-name="'name'">
              <template #selected>
                <div class="flex" >
                <img
                      class="mr-2 w-[22px] h-[15px]"
                      :src="useMemberUtility().getSelectedCountryFlag('')"
                    />
                    <span >Philippines</span>
              </div>
              </template>
            </FormDropdown>
        </div>
        <div class="w-[50%]">
          <p class="mb-1 text-gray-600">Postal Code</p>
          <FormInput :form="form" :field="field"  class="w-[300px]" :placeholder="'--'"></FormInput>
        </div>
      </div>

      <Checkbox>
        Also use as my permanent address
      </Checkbox>
    </div>

    <!-- PERMANENT ADDRESS -->
    <div class="mb-4 pb-4 border-b-[1px] text-sm">
      <label class="text-gray-800" style="font-size: 15px">
        Permanent Address
      </label>

      <div class="w-full flex mb-3">
        <div class="w-[50%]">
          <p class="mb-1 text-gray-600">
            Unit / Bldg / Street / Village / Brgy
          </p>
          <FormInput :form="form" :field="field"></FormInput>
        </div>
        <div class="w-[%]">
          <p class="mb-1 text-gray-600">Municipality / City</p>
          <FormInput :form="form" :field="field"></FormInput>
        </div>
      </div>
      <div class="w-full flex mb-3">
        <div class="w-[50%]">
          <p class="mb-1 text-gray-600">Province / State</p>
          <FormDropdown :options="countryState1" @change:input-value="filterStates1" :display-name="'name'">
              <template #selected>
                <div class="flex" >
                  <span>{{  defaultState }}</span>
              </div>
              </template>
              <template #required>
                  <p
                  class="
                    mb-0
                    text-gray-600
                    font-semibold
                    text-sm text-center
                    px-3
                    py-1
                  "
                >
                  Select a country first
                </p>

                </template>
            </FormDropdown>
            <p
            style="color: #ff4e66"
            class="mb-0 font-bold text-sm"
          >
            States required.
          </p>
        </div>
        <div class="w-[50%]">
          <p class="mb-1 text-gray-600">Region</p>
          <FormInput :form="form" :field="field"  class="w-[300px]"></FormInput>
        </div>
      </div>
      <div class="w-full flex mb-3">
        <div class="w-[50%]">
          <p class="mb-1 text-gray-600">Country</p>
          <FormDropdown :options="country1" @change:input-value="getCountries1" :display-icon="true" :display-name="'name'">
              <template #selected>
                <div class="flex" >
                <img
                      class="mr-2 w-[22px] h-[15px]"
                      :src="useMemberUtility().getSelectedCountryFlag('')"
                    />
                    <span >Philippines</span>
              </div>
              </template>
            </FormDropdown>
        </div>
        <div class="w-[50%]">
          <p class="mb-1 text-gray-600">Postal Code</p>
           <FormInput :form="form" :field="field"  class="w-[300px]"></FormInput>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { computed, ref, onMounted  } from 'vue';
import { countries } from "country-flags-svg";

//components
import FormInput from './FormInput.vue';
import Checkbox from '@/components/atomic-design/atoms/Checkbox.vue';
import FormDropdown from './FormDropdown.vue';

import useMemberUtility from '@/composables/utils/useMemberUtility';


const country = ref(countries)
const country1 = ref(countries)
const countryState = ref({})
const countryState1 = ref({})
const defaultState = ref("--Please select state--")

const getStates = computed(() => {
  let _data = 'Philippines'
  return useMemberUtility().getStatesByCountry(_data)
})

const filteredISO1 = computed(() => {
  let _data = 'Philippines'
  return countries.find((i) => i.name == _data);
})


const form = ref({
  first_name:''
})
console.log(countryState.value)
const field = ref('first name')

const getCountries = (data) => {
  let regex = new RegExp(data, "i");
     // Tests for a match.
  if(data != ''){
      country.value = countries.filter((country) =>
      regex.test(country.name)
    );
  
    return country
    
  }
  
}

const getCountries1 = (data) => {
  let regex = new RegExp(data, "i");
     // Tests for a match.
  if(data != ''){
      country1.value = countries.filter((country) =>
      regex.test(country.name)
    );
  
    return country1
    
  }
  
}

const filterStates = (data) => {
  let _data = 'Philippines'
  let regex = new RegExp(data, "i");
  
     // Tests for a match.
  if(data != ''){
    countryState.value = countryState.value.filter((state) =>
      regex.test(state.name)
    );

    useMemberUtility().getStatesByCountry(_data).then(({data}) => {
      countryState.value = data.sort((a, b) =>
                a.name > b.name ? 1 : -1
              );
    })
  
    return countryState
    
  }
  
}

const filterStates1 = (data) => {
  let _data = 'Philippines'
  let regex = new RegExp(data, "i");
  
     // Tests for a match.
  if(data != ''){
    countryState1.value = countryState1.value.filter((state) =>
      regex.test(state.name)
    );

    useMemberUtility().getStatesByCountry(_data).then(({data}) => {
      countryState1.value = data.sort((a, b) =>
                a.name > b.name ? 1 : -1
              );
    })
  
    return countryState
    
  }
  
}
onMounted(() => {
  let _data = 'Philippines'
 useMemberUtility().getStatesByCountry(_data).then(({data}) => {
  countryState.value = data.sort((a, b) =>
            a.name > b.name ? 1 : -1
          );
          countryState1.value = data.sort((a, b) =>
            a.name > b.name ? 1 : -1
          );
 })
})

</script>