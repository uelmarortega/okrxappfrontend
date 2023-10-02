<template>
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
</template>
<script setup lang="ts">
import { ref} from 'vue';
import { countries } from "country-flags-svg";

import useMemberUtility from '@/composables/utils/useMemberUtility';

import FormDropdown from '../../../components/FormDropdown'


const country = ref(countries)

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

</script>