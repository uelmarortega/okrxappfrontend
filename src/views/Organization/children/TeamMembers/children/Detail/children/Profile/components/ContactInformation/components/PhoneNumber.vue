<template>
           <div class="w-[50%]">
          <div class="position-relative">
            <p class="mb-1 text-gray-600">
              Phone Number
              <span class="text-gray-400">(Optional)</span>   </p>
              <div class="flex flex-row">
              <div class="flex items-center relative" v-if="form.busy">
                <spinner class="absolute left-[-21px]"/>
              </div>
              <FormInput :form="form" :field="'phone'" class="w-[300px]" :placeholder="'--'"  :noBorder="true" :noPadding="true"
              @change="updateProfile"></FormInput>
            </div>
         
          </div>
        </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted, computed } from 'vue';
import { Spinner } from 'flowbite-vue';

//type
import type { Profile } from '@/types/Profile/Profile'

//relative components
import FormInput from '../../../../../components/FormInput';

//store
import { profileStore } from '@/stores/profile';



const props = defineProps({
  profile:{
    type: Object as PropType<Profile>,
  }
})

const form = ref<Form>(new Form({
  phone: ''
}))

function updateProfile() {
  profileStore().update(props.profile.profile_id,props.profile.user_id, form.value)
}


onMounted(async () => {
    form.value.fill(props.profile)
})


</script>