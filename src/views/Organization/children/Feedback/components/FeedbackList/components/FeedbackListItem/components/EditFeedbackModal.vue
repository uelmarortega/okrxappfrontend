<template>
  <Modal ref="modal" @hidden="onHidden">
    <div class="m-4 w-full max-w-2xl rounded-lg bg-white p-6 shadow-xl">
      <div class="mb-4 flex items-start justify-between gap-4">
        <h2 class="text-xl font-semibold text-gray-800">Edit feedback</h2>
        <button
          type="button"
          class="shrink-0 text-gray-400 transition-colors hover:text-gray-600"
          @click="hide"
        >
          <Fa :icon="['fal', 'times']" />
        </button>
      </div>

      <form class="space-y-4" @submit.prevent="submit">
        <div>
          <label class="mb-2 block text-sm font-medium text-gray-700">Type</label>
          <div class="flex rounded-lg bg-gray-100 p-1">
            <button
              type="button"
              class="flex-1 rounded-md py-2 text-sm font-medium transition-colors"
              :class="
                form.type === 'bug' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              "
              @click="form.type = 'bug'"
            >
              Bug
            </button>
            <button
              type="button"
              class="flex-1 rounded-md py-2 text-sm font-medium transition-colors"
              :class="
                form.type === 'feature_request'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              "
              @click="form.type = 'feature_request'"
            >
              Feature
            </button>
          </div>
          <HasError :form="form" field="type" />
        </div>

        <div>
          <label class="mb-1 block text-sm font-medium text-gray-700">Title</label>
          <input
            v-model="form.title"
            type="text"
            class="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            :class="{ 'border-red-500': form.errors?.has('title') }"
          />
          <HasError :form="form" field="title" />
        </div>

        <div class="flex flex-col">
          <label class="mb-1 block text-sm font-medium text-gray-700">Description</label>
          <div
            class="flex h-52 flex-col overflow-hidden rounded-md border border-gray-300 bg-white shadow-sm"
            :class="{ 'border-red-500': form.errors?.has('description') }"
          >
            <RichTextEditor
              v-model="form.description"
              :is-editable="!form.busy"
              placeholder="Details..."
              class="flex-1 overflow-hidden"
              :auto-scroll="true"
            />
          </div>
          <HasError :form="form" field="description" />
        </div>

        <div class="flex justify-end gap-2 border-t border-gray-100 pt-4">
          <button
            type="button"
            class="rounded-md px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
            :disabled="form.busy"
            @click="hide"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="inline-flex min-w-[88px] items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            :disabled="form.busy || !canSubmit"
          >
            <Fa
              v-if="form.busy"
              :icon="['fas', 'spinner-third']"
              class="mr-2 animate-spin"
            />
            Save
          </button>
        </div>
      </form>
    </div>
  </Modal>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'

// stores
import { feedbackStore, type Feedback } from '@/stores/feedback'

// types
import type { PropType } from 'vue'

// libraries
import Form from '@/lib/Form'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import RichTextEditor from '@/components/atomic-design/atoms/RichTextEditor/Default.vue'

//@ts-ignore
import { HasError } from 'vform/src/components/tailwind'

const props = defineProps({
  feedback: {
    type: Object as PropType<Feedback>,
    required: true
  }
})

const modal = ref<InstanceType<typeof Modal>>()
const form = ref(
  new Form({
    type: 'bug' as Feedback['type'],
    title: '',
    description: ''
  })
)

function isRichTextEmpty(html: string | null | undefined): boolean {
  if (html == null || html === '') return true
  const stripped = html.replace(/<p>|<\/p>|<br\s*\/?>|&nbsp;|\s/gi, '')
  return stripped.length === 0
}

const canSubmit = computed(() => {
  return (form.value.title || '').trim().length > 0 && !isRichTextEmpty(form.value.description as string)
})

function fillFromFeedback() {
  const f = props.feedback
  form.value.fill({
    type: f.type,
    title: f.title,
    description: f.description || ''
  })
}

function hide() {
  modal.value?.hide()
}

function onHidden() {
  form.value.reset()
}

async function submit() {
  if (!canSubmit.value || form.value.busy) return
  try {
    await feedbackStore().patch(props.feedback.feedback_id, form.value)
    hide()
  } catch (error) {
    console.error('Failed to update feedback:', error)
  }
}

function show() {
  fillFromFeedback()
  modal.value?.show()
}

defineExpose({
  show,
  hide
})
</script>
