<template>

  <div class="w-[50%]">
    <p class="mb-1 text-gray-600">Province / State</p>
    <FormDropdown :options="countryState" @change:input-value="filterStates" :display-name="'name'" :for="for" @selectedOption="selectedState">
        <template #selected>
          <div class="flex" >
            <span>{{  address?.state ? address?.state : "--Please select state--"}}</span>
          </div>
        </template>
        <template #required>
            <p class="mb-0 text-gray-600 font-semibold text-sm text-center px-3 py-1" v-if="!address?.country">
             Select a country first
            </p>
        </template>
        
      </FormDropdown>
      <p
      style="color: #ff4e66"
      class="mb-0 font-bold text-sm"
      v-if="!address?.state"
    >
 
      States required.
    </p>
  </div>
</template>
<script setup lang="ts">
//npm
import { ref, onMounted, computed, watch} from 'vue';

//relative component

import FormDropdown from '../../../../../components/FormDropdown';

//utility
import useMemberUtility from '@/composables/utils/useMemberUtility';

const props = defineProps({
    address:{
      type:Object,
      required:true
    },
    for:{
      type:String,
      required:true
    }
})

const emits = defineEmits(['changeStateValue'])

const countryState = ref({})

const filterStates = (data) => {
    let _data = props.address?.country ? props.address?.country :'Philippines' 
    let regex = new RegExp(data, "i");

    // Tests for a match.
    if(data != ''){
        countryState.value = countryState.value.filter((state) =>
        regex.test(state.name)
    );
      return countryState
    }

}

function selectedState(value) {
  emits('changeStateValue', value)
}

function changeCountryFlag(country){
  
 useMemberUtility().getStatesByCountry(country).then(({data}) => {
  countryState.value = data.sort((a, b) =>
            a.name > b.name ? 1 : -1
          );
 })
}

watch(() => props.address?.country, (newValue) => {
      if(newValue){
        changeCountryFlag(newValue)
      }
    });

onMounted(() => {
  let _data = props.address?.country ? props.address?.country :'Philippines' 
  changeCountryFlag(_data)
})

</script>