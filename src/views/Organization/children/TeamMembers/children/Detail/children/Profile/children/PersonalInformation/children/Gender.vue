<template>
  <div class="flex flex-col position-relative h-full">
     <label class="mb-1 text-gray-600">Gender</label>
     <div class="flex flex-row">
          <div class="flex items-center relative" v-if="form.busy">
            <spinner class="absolute left-[-21px]"/>
          </div>
     <div class="flex items-center h-full w-20">
        <Radio class="px-1" v-model="form.gender" value="male" label="Male"/>
        <Radio class="px-1" v-model="form.gender" value="female" label="Female" />
    </div>  
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted, watch} from 'vue';
import { Radio, Spinner } from 'flowbite-vue';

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
  gender: ''
}))

watch(() => form.value.gender, (newValue) => {
      profileStore().update(props.profile.profile_id,props.profile.user_id, form.value)
});

onMounted(async () => {
    form.value.fill(props.profile)
})

</script>