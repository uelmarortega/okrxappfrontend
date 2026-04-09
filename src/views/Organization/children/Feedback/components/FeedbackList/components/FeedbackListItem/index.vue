<template>
  <article
    class="relative overflow-hidden rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 hover:border-gray-300 hover:shadow-md sm:p-6">
    <div class="pointer-events-none absolute inset-y-0 left-0 w-1"
      :class="displayFeedback.type === 'bug' ? 'bg-red-500' : 'bg-emerald-500'" aria-hidden="true" />

    <div class="flex items-start gap-4 sm:gap-6">
      <aside class="shrink-0 pt-1">
        <VoteButton :feedback="displayFeedback" />
      </aside>

      <div class="min-w-0 flex-1 space-y-4 pl-1 sm:pl-0">
        <header class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <div class="min-w-0 flex-1 space-y-2">
            <h3 class="text-lg font-semibold leading-snug text-gray-900 sm:text-xl">
              {{ displayFeedback.title }}
            </h3>
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-medium text-gray-500">
                #{{ displayFeedback.type === 'bug' ? 'BR' : 'FR' }}-{{ displayFeedback.feedback_id }}
              </span>
              <span class="text-gray-300">&bull;</span>
              <span class="inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset" :class="displayFeedback.type === 'bug'
                  ? 'bg-red-50 text-red-700 ring-red-600/10'
                  : 'bg-emerald-50 text-emerald-700 ring-emerald-600/10'
                ">
                <Fa :icon="['fal', displayFeedback.type === 'bug' ? 'bug' : 'lightbulb-on']"
                  class="mr-1.5 text-[10px]" />
                {{ displayFeedback.type === 'bug' ? 'Bug' : 'Feature' }}
              </span>
              <span v-if="displayFeedback.priority"
                class="inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset" :class="{
                  'bg-gray-50 text-gray-600 ring-gray-500/10': displayFeedback.priority === 'low',
                  'bg-blue-50 text-blue-700 ring-blue-700/10': displayFeedback.priority === 'medium',
                  'bg-orange-50 text-orange-700 ring-orange-600/10': displayFeedback.priority === 'high',
                  'bg-red-50 text-red-700 ring-red-600/10': displayFeedback.priority === 'critical'
                }">
                {{ displayFeedback.priority }}
              </span>
              <span v-if="displayFeedback.category && displayFeedback.category !== 'other'"
                class="inline-flex items-center rounded-md bg-purple-50 px-2 py-1 text-xs font-medium capitalize text-purple-700 ring-1 ring-inset ring-purple-700/10">
                {{ displayFeedback.category }}
              </span>
              <span
                class="inline-flex items-center rounded-md px-2 py-1 text-xs font-medium capitalize ring-1 ring-inset"
                :class="{
                  'bg-amber-50 text-amber-700 ring-amber-600/20': displayFeedback.status === 'open',
                  'bg-blue-50 text-blue-700 ring-blue-700/10': displayFeedback.status === 'in-progress',
                  'bg-emerald-50 text-emerald-700 ring-emerald-600/10': displayFeedback.status === 'resolved',
                  'bg-gray-50 text-gray-600 ring-gray-500/10': displayFeedback.status === 'closed'
                }">
                {{ displayFeedback.status ? displayFeedback.status.replace('-', ' ') : 'Open' }}
              </span>
            </div>
          </div>

          <div class="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end sm:gap-2">
            <div class="flex items-center gap-2 text-xs text-gray-500">
              <span>{{ formatDate(displayFeedback.created_at) }}</span>
              <Popper v-if="canModify" trigger="click-to-toggle" placement="bottom-end">
                <template #trigger>
                  <button type="button"
                    class="rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <Fa :icon="['fas', 'ellipsis-v']" class="text-sm" />
                  </button>
                </template>
                <template #default="{ close }">
                  <div class="w-32 py-1">
                    <ListGroupItem @click="openEdit(); close()">
                      <template #prefix>
                        <Fa :icon="['fal', 'pen']" />
                      </template>
                      Edit
                    </ListGroupItem>
                    <ListGroupItem class="!text-danger" @click="confirmDelete(); close()">
                      <template #prefix>
                        <Fa :icon="['fal', 'trash-alt']" />
                      </template>
                      Delete
                    </ListGroupItem>
                  </div>
                </template>
              </Popper>
            </div>
          </div>
        </header>

        <div
          class="prose prose-sm prose-gray max-w-none text-gray-600 [&_a]:font-medium [&_a]:text-blue-600 [&_a]:no-underline hover:[&_a]:underline"
          v-html="displayFeedback.description" />

        <button v-if="file" type="button"
          class="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          @click="$emit('open-image', file.url)">
          <Fa :icon="['fas', 'paperclip']" class="text-gray-400" />
          View attached screenshot
        </button>

        <footer class="pt-2">
          <button type="button"
            class="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-700 focus:outline-none"
            @click="toggleComments">
            <Fa :icon="['fal', 'comments']" />
            <span>{{ displayFeedback.chats_count || 0 }} comments</span>
            <Fa :icon="isCommentsExpanded ? ['fal', 'chevron-up'] : ['fal', 'chevron-down']" class="ml-1 text-xs" />
          </button>
          <div v-if="isCommentsExpanded" class="mt-4 border-t border-gray-100 pt-4">
            <CommentSection :feedback="displayFeedback" />
          </div>
        </footer>
      </div>
    </div>

    <EditFeedbackModal ref="editModal" :feedback="displayFeedback" />
  </article>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'
import { format } from 'date-fns'
import { ListGroupItem } from 'flowbite-vue'

// stores
import { authStore } from '@/stores/auth'
import { fileStore } from '@/stores/file/file'

// types
import { feedbackStore, type Feedback } from '@/stores/feedback'

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue'

// relative components
import EditFeedbackModal from './components/EditFeedbackModal.vue'
import VoteButton from './components/VoteButton.vue'
import CommentSection from './components/CommentSection/index.vue'

const props = defineProps<{
  feedback: Feedback
}>()

const emit = defineEmits<{
  (e: 'open-image', src: string): void
  (e: 'deleted'): void
}>()

const isCommentsExpanded = ref(false)
const editModal = ref<InstanceType<typeof EditFeedbackModal>>()

const displayFeedback = computed(
  () =>
    feedbackStore().entries.find(i => i.feedback_id == props.feedback.feedback_id) ?? props.feedback
)

const canModify = computed(() => {
  const authId = authStore().user?.user_id
  const creatorId =
    displayFeedback.value.created_by ?? displayFeedback.value.creator?.user_id
  return authId != null && creatorId != null && creatorId === authId
})

const file = computed(() => {
  return fileStore().entries.find(i => i.file_id == props.feedback.screenshot_file_id)
})

const toggleComments = () => {
  isCommentsExpanded.value = !isCommentsExpanded.value
}

function openEdit() {
  editModal.value?.show()
}

function confirmDelete() {
  const id = displayFeedback.value.feedback_id
  Swal.fire({
    title: 'Delete this feedback?',
    text: 'This cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, delete it',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => feedbackStore().delete(id)
  }).then(result => {
    if (result.isConfirmed) {
      emit('deleted')
    }
  })
}

const formatDate = (date: Date | string | number) => {
  if (!date) return ''
  const parsedDate = new Date(date)
  if (isNaN(parsedDate.getTime())) return ''
  return format(parsedDate, 'MMM d, yyyy HH:mm')
}
</script>
