<template>
    <div class="position-relative">
      
      <p class="mb-1 text-gray-600">Blood Type</p>
      <div class="flex flex-row">
          <div class="flex items-center relative" v-if="form.busy">
            <spinner class="absolute left-[-21px]"/>
          </div>
      <FormSelect :size="'sm'" :options="useMemberUtility().bloodType" :style="2" :model-value="convertInitialValue(form.blood_type)" :for="'blood_type'" @update:modelValueFormSelect="updateProfile"></FormSelect>
      </div>
    </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted } from 'vue';
import { Spinner } from 'flowbite-vue';

//utility
import useMemberUtility from '@/composables/utils/useMemberUtility'

//related component
import FormSelect from '../../../../../components/FormSelect';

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
  blood_type: ''
}))

const convertInitialValue = (value) => {
  if(value === null){
    return '--'
  }
  return value
}

function updateProfile(value) {
  if(value.for === 'blood_type'){
    form.value.blood_type = value.value
    profileStore().update(props.profile.profile_id,props.profile.user_id, form.value)
  }
}

onMounted(async () => {
    form.value.fill(props.profile)
})

</script>