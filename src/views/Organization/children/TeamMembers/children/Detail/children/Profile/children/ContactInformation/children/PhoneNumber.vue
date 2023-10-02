<template>
           <div class="w-[50%]">
          <div class="position-relative">
            <p class="mb-1 text-gray-600">
              Phone Number
              <span class="text-gray-400">(Optional)</span>
              <FormInput :form="form" :field="'phone'" class="w-[300px]" :placeholder="'--'"></FormInput>
            </p>
          </div>
        </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted } from 'vue';

//type
import type { Profile } from '@/types/Profile/Profile'

//relative components
import FormInput from '../../../components/FormInput.vue';



const props = defineProps({
  profile:{
    type: Object as PropType<Profile>,
  }
})

const form = ref<Form>(new Form({
  phone: ''
}))

onMounted(async () => {
    form.value.fill(props.profile)
})


</script>