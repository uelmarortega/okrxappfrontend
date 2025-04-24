<template>
  <div class="flex w-[70%] items-center">
    <img 
      class="rounded-full border mr-2 dark:border-gray-600"
      src="/images/love_languages/words_of_affirmation.svg"
    />
    <div>
      <p class="dark:text-black-400">Words Of Affirmation</p>
      <p
        class="text-[11px] text-red-400"
        v-if="loveLanguage && loveLanguage.primary === 'words_of_affirmation'"
      >
        Primary
      </p>
      <p
        class="text-[11px] text-orange-400"
        v-if="loveLanguage && loveLanguage.secondary === 'words_of_affirmation'"
      >
        Secondary
      </p>
    </div>
  </div>
  <div class="flex w-[30%] justify-end">
    <FormInput
      :form="form"
      :field="'words_of_affirmation_score'"
      class="mt-1 w-[60px]"
      :add-class="'border-gray-500'"
      @change="updateLoveLanguage"
    />
  </div>
</template>
<script setup lang="ts">
import { ref, type PropType, onMounted } from 'vue'
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';
//related component
import FormInput from './../../../../../../../components/FormInput.vue'
//type
import type { LoveLanguage } from '@/types/Profile/LoveLanguage'

//store
import { loveLanguageStore } from '@/stores/love_language'

const props = defineProps({
  loveLanguage: {
    type: Object as PropType<LoveLanguage>,
    default: null
  }
})

const emits = defineEmits(['updateScore'])

const form = ref<Form>(
  new Form({
    words_of_affirmation_score: null
  })
)

function updateLoveLanguage() {
  form.value.words_of_affirmation_score = Number(form.value.words_of_affirmation_score)
  emits('updateScore', {
    name: 'words_of_affirmation',
    value: form.value.words_of_affirmation_score
  })
  console.log(form.value)
  loveLanguageStore()
    .patch(props.loveLanguage?.language_id, form.value)
    .then(() => {
      useToast().success('Love language has been updated successfully.',{position: 'top-right'})
    })
    .catch(() => {
      useToast().error('Error in updating the filed.',{position: 'top-right'})
    })
}

onMounted(async () => {
  if (props.loveLanguage) {
    form.value.fill(props.loveLanguage)
  }
})
</script>
