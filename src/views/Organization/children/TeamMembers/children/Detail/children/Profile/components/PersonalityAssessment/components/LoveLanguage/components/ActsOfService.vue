<template>
  <div class="flex w-[50%] items-center">
    <img
      class="rounded-full border mr-2 dark:border-gray-600"
      src="/images/love_languages/acts_of_service.svg"
    />
    <div>
      <p class="dark:text-black-400">Acts of Service</p>
      <p
        class="text-[11px] text-red-400"
        v-if="loveLanguage && loveLanguage.primary === 'acts_of_service'"
      >
        Primary
      </p>
      <p
        class="text-[11px] text-orange-400"
        v-if="loveLanguage && loveLanguage.secondary === 'acts_of_service'"
      >
        Secondary
      </p>
    </div>
  </div>
  <div class="flex w-[50%] justify-end">
    <FormInput
      :form="form"
      :field="'acts_of_service_score'"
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
    acts_of_service_score: null
  })
)

function updateLoveLanguage() {
  form.value.acts_of_service_score = Number(form.value.acts_of_service_score)
  emits('updateScore', { name: 'acts_of_service', value: form.value.acts_of_service_score })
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
