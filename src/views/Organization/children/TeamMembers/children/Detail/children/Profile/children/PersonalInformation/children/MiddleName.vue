<template>
    <div class="pr-5 w-1/4" role="group">
        <label class="text-gray-600">Middle Name</label>
        <FormInput class="mt-1" :form="form" :field="'middle_name'" :placeholder="'--'"></FormInput>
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
  middle_name: ''
}))



onMounted(async () => {
    form.value.fill(props.profile)
})

</script>