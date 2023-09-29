<template>
  <div class="flex flex-col position-relative h-full">
     <label class="mb-1 text-gray-600">Gender</label>
     <div class="flex items-center h-full w-20">
        <Radio class="px-1" v-model="form.gender" value="male" label="Male"/>
        <Radio class="px-1" v-model="form.gender" value="female" label="Female" />
    </div>  
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted, watch} from 'vue';
import { Radio } from 'flowbite-vue';


//type
import type { Profile } from '@/types/Profile/Profile'

const props = defineProps({
  profile:{
    type: Object as PropType<Profile>,
  }
})

const form = ref<Form>(new Form({
  gender: ''
}))

onMounted(async () => {
    form.value.fill(props.profile)
})

</script>