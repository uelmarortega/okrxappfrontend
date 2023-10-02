<template>
      <div class="w-[50%] position-relative">
          <p class="mb-1 text-gray-600">
            Mobile Number
            <span class="text-sm text-gray-400">(press enter to update)</span>
            <VueTelInput v-model="form.mobile_number" 
            :preferredCountries="['US', 'AU', 'ID', 'PH']"
            mode="international"
            class="vue-tel-input" 
            autoFormat
            inputOptions.showDialCode
            validCharactersOnly
            inputOptions.type="tel"
            style="box-shadow: none"
            :value="form.mobile_number"></VueTelInput>
          </p>
        </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted } from 'vue';

import { VueTelInput } from 'vue3-tel-input';
import 'vue3-tel-input/dist/vue3-tel-input.css';

//type
import type { Profile } from '@/types/Profile/Profile'


const props = defineProps({
  profile:{
    type: Object as PropType<Profile>,
  }
})

const form = ref<Form>(new Form({
  mobile_number: ''
}))

const initialValue = () => {
  if(props.profile?.mobile_number === null){
    form.value.mobile_number == ''
  }else{
    form.value.fill(props.profile)
  }
}

onMounted(async () => {
  initialValue()
})


</script>
<style lang="scss" scoped>
.vue-tel-input{
  width: 280px;
  height: 30px;
  border: none;
}

</style>