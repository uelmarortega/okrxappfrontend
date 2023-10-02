<template>
  <div class="position-relative">
    <label class="mb-1 text-gray-600">Civil Status</label>
    <FormSelect :size="'sm'" class="w-[150px]" :options="useMemberUtility().civilStatus" :style="2" :model-value="convertInitialValue(form.civil_status)"></FormSelect>
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted } from 'vue';

//utility
import useMemberUtility from '@/composables/utils/useMemberUtility'

//related component
import FormSelect from '../../../components/FormSelect.vue';
//type
import type { Profile } from '@/types/Profile/Profile'

const props = defineProps({
  profile:{
    type: Object as PropType<Profile>,
  }
})

const convertInitialValue = (value) => {
  if(value === null){
    return '--'
  }
  return value
}

const form = ref<Form>(new Form({
  civil_status: null
}))


onMounted(async () => {
    form.value.fill(props.profile)
})

</script>