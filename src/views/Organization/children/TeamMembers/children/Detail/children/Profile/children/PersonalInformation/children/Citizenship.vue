<template>
  <div class="position-relative" role="group">
     <p class="mb-3 text-gray-600">Citizenship</p>
     <FormDropdown :options="options" @change:input-value="getNationalities" :display-icon="true" :display-name="'demonym'">
       <template #selected>
          <div class="flex" >
            <img
               class="mr-2 w-[22px] h-[15px]"
               :src="useMemberUtility().getSelectedNationalityFlag(form.citizenship)"
            />
              <span >{{form.citizenship ? form.citizenship : useMemberUtility().defaultCitizenship }}</span>
           </div>
       </template>
     </FormDropdown>
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted } from 'vue';
import { countries } from "country-flags-svg";

//utility
import useMemberUtility from '@/composables/utils/useMemberUtility'

//type
import type { Profile } from '@/types/Profile/Profile'

//related component
import FormDropdown from "../../../components/FormDropdown";

const options = ref(countries)

const props = defineProps({
  profile:{
    type: Object as PropType<Profile>,
  }
})




const getNationalities = (data) => {
  let regex = new RegExp(data, "i");
     // Tests for a match.
  if(data != ''){
      options.value = countries.filter((country) =>
      regex.test(country.demonym)
    );
  
  return options
    
  }

}
const form = ref<Form>(new Form({
  citizenship: ''
}))

console.log(form.value.citizenship)

onMounted(async () => {
    form.value.fill(props.profile)
})


</script>