<template>
    <div class="pr-5 w-1/4" role="group">
        <label class="mb-2 text-gray-600">First Name</label>
        <FormInput class="mt-1" :form="form" :field="'first_name'" :placeholder="'--'"></FormInput>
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
  first_name: ''
}))

const show = ref(true)


onMounted(async () => {
    form.value.fill(props.profile)
})

</script>