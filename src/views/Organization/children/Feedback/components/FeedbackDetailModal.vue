<template>
  <Modal ref="modal" @hidden="onHidden">
    <div class="flex w-[calc(100vw-2rem)] max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" style="max-height: 90vh">

      <!-- Header -->
      <div class="flex flex-shrink-0 items-start justify-between gap-4 px-6 py-4 border-b border-gray-100">
        <div class="min-w-0 flex-1">
          <div class="mb-1 flex flex-wrap items-center gap-2">
            <span class="font-mono text-xs text-gray-400">
              #{{ displayFeedback.type === 'bug' ? 'BR' : 'FR' }}-{{ displayFeedback.feedback_id }}
            </span>
            <span
              class="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold"
              :class="displayFeedback.type === 'bug' ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'"
            >
              <Fa :icon="['fal', displayFeedback.type === 'bug' ? 'bug' : 'lightbulb-on']" class="text-[10px]" />
              {{ displayFeedback.type === 'bug' ? 'Bug Report' : 'Feature Request' }}
            </span>
          </div>
          <h2 class="text-xl font-bold leading-snug text-gray-900">{{ displayFeedback.title }}</h2>
        </div>
        <button
          type="button"
          class="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
          @click="hide"
        >
          <Fa :icon="['fal', 'times']" />
        </button>
      </div>

      <!-- Body: two-column -->
      <div class="flex min-h-0 flex-1 overflow-hidden">

        <!-- Main content -->
        <div class="flex-1 overflow-y-auto px-6 py-5">

          <!-- Description -->
          <div class="mb-6">
            <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">Description</p>
            <div
              v-if="displayFeedback.description"
              class="prose prose-sm prose-gray max-w-none rounded-lg border border-gray-100 bg-gray-50 p-4 text-gray-700 [&_a]:font-medium [&_a]:text-blue-600 [&_a]:no-underline hover:[&_a]:underline"
              v-html="displayFeedback.description"
            />
            <p v-else class="rounded-lg border border-dashed border-gray-200 p-4 text-sm italic text-gray-400">
              No description provided.
            </p>
          </div>

          <!-- Screenshot -->
          <div v-if="screenshotFile" class="mb-6">
            <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">Screenshot</p>
            <div class="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
              <div class="relative" style="background: #f8fafc">
                <!-- Skeleton shown until image loads -->
                <div
                  v-if="!screenshotLoaded"
                  class="flex h-48 w-full animate-pulse items-center justify-center bg-gray-100"
                >
                  <Fa :icon="['fal', 'image']" class="text-3xl text-gray-300" />
                </div>
                <img
                  :src="screenshotFile.url"
                  class="w-full cursor-zoom-in object-contain transition-opacity hover:opacity-90"
                  :class="screenshotLoaded ? 'opacity-100' : 'absolute inset-0 opacity-0'"
                  style="max-height: 320px; background: #f8fafc"
                  alt="Attached screenshot"
                  @load="screenshotLoaded = true"
                  @click="openLightbox(screenshotFile.url)"
                />
              </div>
            </div>
          </div>

          <!-- Comments -->
          <div class="border-t border-gray-100 pt-5">
            <button
              type="button"
              class="flex w-full items-center justify-between rounded-lg px-1 py-1 text-sm font-semibold text-gray-600 transition-colors hover:text-gray-900 focus:outline-none"
              @click="isCommentsExpanded = !isCommentsExpanded"
            >
              <span class="flex items-center gap-2">
                <Fa :icon="['fal', 'comments']" class="text-gray-400" />
                Discussion
                <span class="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-500">
                  {{ displayFeedback.chats_count || 0 }}
                </span>
              </span>
              <Fa
                :icon="isCommentsExpanded ? ['fal', 'chevron-up'] : ['fal', 'chevron-down']"
                class="text-xs text-gray-400"
              />
            </button>
            <div v-if="isCommentsExpanded" class="mt-3">
              <CommentSection :feedback="displayFeedback" />
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="w-56 flex-shrink-0 overflow-y-auto border-l border-gray-100 bg-gray-50/60 px-4 py-5 space-y-5">

          <!-- Votes -->
          <div>
            <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">Votes</p>
            <VoteButton :feedback="displayFeedback" />
          </div>

          <!-- Status -->
          <div>
            <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">Status</p>
            <span
              class="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize"
              :class="{
                'bg-amber-100 text-amber-700': displayFeedback.status === 'open',
                'bg-blue-100 text-blue-700': displayFeedback.status === 'in-progress',
                'bg-emerald-100 text-emerald-700': displayFeedback.status === 'resolved',
                'bg-gray-100 text-gray-600': displayFeedback.status === 'closed',
              }"
            >
              {{ displayFeedback.status ? displayFeedback.status.replace('-', ' ') : 'Open' }}
            </span>
          </div>

          <!-- Priority -->
          <div v-if="displayFeedback.priority">
            <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">Priority</p>
            <span
              class="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize"
              :class="{
                'bg-gray-100 text-gray-600': displayFeedback.priority === 'low',
                'bg-blue-100 text-blue-700': displayFeedback.priority === 'medium',
                'bg-orange-100 text-orange-700': displayFeedback.priority === 'high',
                'bg-red-100 text-red-700': displayFeedback.priority === 'critical',
              }"
            >
              {{ displayFeedback.priority }}
            </span>
          </div>

          <!-- Category -->
          <div v-if="displayFeedback.category && displayFeedback.category !== 'other'">
            <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">Category</p>
            <span class="inline-flex items-center rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold capitalize text-purple-700">
              {{ displayFeedback.category }}
            </span>
          </div>

          <!-- Submitted -->
          <div>
            <p class="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">Submitted</p>
            <p class="text-xs text-gray-600">{{ formatDate(displayFeedback.created_at) }}</p>
          </div>

        </div>
      </div>
    </div>
  </Modal>

  <!-- Local lightbox — teleported to body to avoid triggering the dialog backdrop -->
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="lightboxSrc"
        id="feedback-lightbox"
        class="fixed inset-0 z-[9999] flex items-center justify-center p-6"
        tabindex="-1"
        @click.self="lightboxSrc = null"
        @keydown.esc.stop="lightboxSrc = null"
      >
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/80 backdrop-blur-sm" @click="lightboxSrc = null" />

        <!-- Close button -->
        <button
          type="button"
          class="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition-all hover:bg-white/25 hover:ring-white/40"
          @click="lightboxSrc = null"
        >
          <Fa :icon="['fal', 'times']" class="text-base" />
        </button>

        <!-- Image -->
        <img
          :src="lightboxSrc"
          class="relative z-10 max-h-[90vh] max-w-full rounded-xl object-contain shadow-2xl"
          alt="Screenshot"
        />
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, nextTick } from 'vue'
import { format } from 'date-fns'

// stores
import { feedbackStore, type Feedback } from '@/stores/feedback'
import { fileStore } from '@/stores/file/file'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'

// relative components
import VoteButton from './FeedbackList/components/FeedbackListItem/components/VoteButton.vue'
import CommentSection from './FeedbackList/components/FeedbackListItem/components/CommentSection/index.vue'

const props = defineProps({
  feedback: {
    type: Object as () => Feedback,
    required: true
  }
})

const modal = ref<InstanceType<typeof Modal>>()
const isCommentsExpanded = ref(false)
const lightboxSrc = ref<string | null>(null)
const screenshotLoaded = ref(false)

function openLightbox(src: string) {
  lightboxSrc.value = src
  nextTick(() => {
    document.getElementById('feedback-lightbox')?.focus()
  })
}

const displayFeedback = computed(
  () =>
    feedbackStore().entries.find(i => i.feedback_id == props.feedback.feedback_id) ??
    props.feedback
)

const screenshotFile = computed(() => {
  const fileId = displayFeedback.value.screenshot_file_id
  if (!fileId) return null
  return fileStore().entries.find(i => i.file_id == fileId) ?? null
})

function formatDate(date: Date | string | number) {
  if (!date) return ''
  const parsed = new Date(date)
  if (isNaN(parsed.getTime())) return ''
  return format(parsed, 'MMM d, yyyy HH:mm')
}

function show() {
  modal.value?.show()
}

function hide() {
  modal.value?.hide()
}

function onHidden() {
  isCommentsExpanded.value = false
  lightboxSrc.value = null
  screenshotLoaded.value = false
}

defineExpose({ show, hide })
</script>
