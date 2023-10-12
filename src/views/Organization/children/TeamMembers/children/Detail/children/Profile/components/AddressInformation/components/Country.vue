<template>
    <div class="w-[50%]">
        <p class="mb-1 text-gray-600">Country</p>
          <FormDropdown :options="country" @change:input-value="getCountries" :display-icon="true" :display-name="'name'" :for="for"
          @selectedOption="selectedCountry">
              <template #selected>
                <div class="flex" >
                <img
                      class="mr-2 w-[22px] h-[15px]"
                      :src="useMemberUtility().getSelectedCountryFlag(address?.country)"
                      v-if="address?.country"
                    />
                    <span >{{ address?.country }}</span>
              </div>
              </template>
            </FormDropdown>
    </div>
</template>
<script setup lang="ts">
import { ref} from 'vue';
import { countries } from "country-flags-svg";

//utility
import useMemberUtility from '@/composables/utils/useMemberUtility';

//related components
import FormDropdown from '../../../../../components/FormDropdown'

defineProps({
  address:{
    type:Object,
    required:true
  },
  for:{
    type:String,
    required:true
  }
})

const country = ref(countries)

const emits = defineEmits(['selectedCountryOption'])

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

function selectedCountry(value) {
  emits('selectedCountryOption', value)
}

</script>