<template>
    <div class="w-[50%] position-relative">
          <p class="mb-1 text-gray-600">
            Personal Email Address <span class="text-gray-400">(Optional)</span>
           <FormInput :form="form" :field="'personal_email'" class="w-[300px]"  :placeholder="'--'"></FormInput>
          </p>
    </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted } from 'vue';

//relative components
import FormInput from '../../../components/FormInput.vue';

//type
import type { Profile } from '@/types/Profile/Profile'

const props = defineProps({
  profile:{
    type: Object as PropType<Profile>,
  }
})

const form = ref<Form>(new Form({
  personal_email: ''
}))

onMounted(async () => {
    form.value.fill(props.profile)
})

</script>