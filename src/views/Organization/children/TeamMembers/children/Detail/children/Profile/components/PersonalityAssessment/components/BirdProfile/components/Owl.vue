<template>
  <div class="flex w-[50%] items-center">
    <img class="rounded-full border mr-2" src="/images/bird_profile/owl.svg" />
    <div>
      <p class="dark:text-black-400">Owl</p>
      <p class="text-[11px] text-red-400" v-if="birdProfile && birdProfile.primary === 'owl'">
        Primary
      </p>
      <p class="text-[11px] text-orange-400" v-if="birdProfile && birdProfile.secondary === 'owl'">
        Secondary
      </p>
    </div>
  </div>
  <div class="flex w-[50%] justify-center">
    <FormInput
      :form="form"
      :field="'owl_score'"
      class="mt-1 w-[60px]"
      :add-class="'border-gray-500'"
      @change="updateBirdProfile"
    />
  </div>
</template>
<script setup lang="ts">
//npm
import { ref, type PropType, onMounted } from 'vue'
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

const form = ref<Form>(
  new Form({
    owl_score: null
  })
)

const emits = defineEmits(['updateScore'])

function updateBirdProfile() {
  form.value.owl_score = Number(form.value.owl_score)
  emits('updateScore', { name: 'owl', value: form.value.owl_score })
  birdProfileStore()
    .patch(props.birdProfile?.bird_profile_id, form.value)
    .then(() => {
      useToast().success('Bird profile has been updated successfully.',{position: 'top-right'})
    })
    .catch(() => {
      useToast().error('Error in updating the filed.',{position: 'top-right'})
    })
}

onMounted(async () => {
  if (props.birdProfile) {
    form.value.fill(props.birdProfile)
  }
})
</script>
