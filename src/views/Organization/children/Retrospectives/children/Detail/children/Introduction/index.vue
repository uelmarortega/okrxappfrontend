<template>
  <PerfectScrollbar class="absolute w-full h-full flex flex-col justify-center">
    <div class="bg-white rounded shadow border w-[530px] mx-auto p-5 dark:bg-black-700 dark:border-gray-600">
      <div class="mb-5 text-center text-5xl text-primary dark:text-white">
        <Fa :icon="['fad', 'comments-question']" />
      </div>
      <Question v-if="questionForm" :form="questionForm" />

      <div class="text-center mb-3">
        <Button @click="generateQuestion" size="md" outlined class="dark:bg-primary dark:text-white"> Generate Question </Button>
      </div>

      <div v-if="questionForm">
        <SelectedAnswer v-if="currentUserId" :userId="currentUserId" :form="questionForm" />
        <Answer v-else :form="questionForm" :retrospective="retrospective" />
      </div>
    </div>
  </PerfectScrollbar>
</template>
<script setup lang="ts">
// npm dependencies
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { computed, ref, type PropType, onMounted, watch } from 'vue'

// common components
import Button from '@/components/atomic-design/atoms/Button.vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// stores
import { formStore } from '@/stores/form/form'
import { retrospectiveStore } from '@/stores/retrospective/retrospective'
import { sessionStore } from '@/stores/session/session'

// relative components
import Question from './components/Question.vue'
import Answer from './components/Answer.vue'
import SelectedAnswer from './components/SelectedAnswer.vue'

const props = defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// states
const isGeneratingQuestion = ref(false)

// computed
const questionForm = computed(() =>
  formStore().entries.find((i) => i.form_id === props.retrospective.question_form_id)
)
const currentUserId = computed(() => sessionStore().meta?.current_user_id)

// methods
function generateQuestion() {
  isGeneratingQuestion.value = true
  retrospectiveStore()
    .generateQuestionForm(props.retrospective.retrospective_id)
    .finally(() => {
      isGeneratingQuestion.value = false
    })
}

onMounted(() => {
  if (!questionForm.value) {
    generateQuestion()
  }
})

watch(
  () => questionForm.value,
  () => {
    if (questionForm.value) {
      formStore().listen(questionForm.value.form_id)
    }
  },
  { immediate: true }
)
</script>
