<template>
    <div class="w-[50%] position-relative">
          <div class="mb-1 text-gray-600">
            Personal Email Address <span class="text-gray-400">(Optional)</span> </div>
            <div class="flex flex-row" >
          <div class="flex items-center relative" v-if="form.busy">
            <spinner class="absolute left-[-21px]"/>
          </div>
           <FormInput :form="form" :field="'personal_email'" class="w-[300px]"  :placeholder="'--'"  :noBorder="true" :noPadding="true" @change="updateProfile"></FormInput>
          </div>
    </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted } from 'vue';
import { Spinner } from 'flowbite-vue';


//relative components
import FormInput from '../../../../../components/FormInput';

//type
import type { Profile } from '@/types/Profile/Profile'


//store
import { profileStore } from '@/stores/profile';

const props = defineProps({
  profile:{
    type: Object as PropType<Profile>,
  }
})

const form = ref<Form>(new Form({
  personal_email: ''
}))


function updateProfile() {
  profileStore().update(props.profile.profile_id,props.profile.user_id, form.value)
}


onMounted(async () => {
    form.value.fill(props.profile)
})

</script>