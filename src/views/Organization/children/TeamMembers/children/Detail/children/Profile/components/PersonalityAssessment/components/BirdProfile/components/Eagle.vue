<template>
  <div class="flex w-[50%] items-center">
    <img class="rounded-full border mr-2" src="/images/bird_profile/eagle.svg" />
    <div>
      <p class="dark:text-black-400">Eagle</p>
      <p class="text-[11px] text-red-400" v-if="birdProfile && birdProfile.primary === 'eagle'">
        Primary
      </p>
      <p
        class="text-[11px] text-orange-400"
        v-if="birdProfile && birdProfile.secondary === 'eagle'"
      >
        Secondary
      </p>
    </div>
  </div>
  <div class="flex w-[50%] justify-center">
    <FormInput
      :form="form"
      :field="'eagle_score'"
      class="mt-1 w-[60px]"
      :add-class="'border-gray-500'"
      @change="updateBirdProfile"
    />
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, ref, onMounted } from 'vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';
//related component
import FormInput from './../../../../../../../components/FormInput.vue'

//type
import type { BirdProfile } from '@/types/Profile/BirdProfile'

//store
import { birdProfileStore } from '@/stores/bird_profile'

const props = defineProps({
  birdProfile: {
    type: Object as PropType<BirdProfile>,
    default: null
  }
})

const emits = defineEmits(['updateScore'])

const form = ref<Form>(
  new Form({
    eagle_score: null
  })
)

function updateBirdProfile() {
  form.value.eagle_score = Number(form.value.eagle_score)
  emits('updateScore', { name: 'eagle', value: form.value.eagle_score })
  birdProfileStore()
    .patch(props.birdProfile?.bird_profile_id, form.value)
    .then(() => {
      useToast().success('Bird profile has been updated successfully.',{position: 'top-right'})
    })
    .catch(() => {
      useToast().error('Error in updating the filed.',{position: 'top-right'})
    })
}

onMounted(() => {
  if (props.birdProfile) {
    form.value.fill(props.birdProfile)
  }
})
</script>
