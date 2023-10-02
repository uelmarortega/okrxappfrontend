<template>
    <div class="position-relative">
      <p class="mb-1 text-gray-600">Blood Type</p>
      <FormSelect :size="'sm'" :options="useMemberUtility().bloodType" :style="2" :model-value="convertInitialValue(form.blood_type)"></FormSelect>
    </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted } from 'vue';

//utility
import useMemberUtility from '@/composables/utils/useMemberUtility'

//related component
import FormSelect from '../../../components/FormSelect';

//type
import type { Profile } from '@/types/Profile/Profile'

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

onMounted(async () => {
    form.value.fill(props.profile)
})

</script>