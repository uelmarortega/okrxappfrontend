<template>
  <article class="flex gap-3">
    <div class="shrink-0">
      <UserAvatar v-if="comment.user" :user="comment.user" :size="32" />
      <div
        v-else
        class="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-xs font-bold text-white shadow-sm"
      >
        U
      </div>
    </div>

    <div
      class="min-w-0 flex-1 rounded-2xl rounded-tl-none border border-gray-200 bg-white p-3.5 shadow-sm"
    >
      <header class="mb-1.5 flex items-center justify-between gap-2">
        <span class="min-w-0 truncate text-sm font-bold text-gray-900">{{ displayName }}</span>
        <div class="flex shrink-0 items-center gap-1.5">
          <time
            class="flex items-center text-xs text-gray-500"
            :datetime="createdAtIso || undefined"
          >
            <Fa :icon="['fal', 'clock']" class="mr-1 opacity-70" />
            {{ createdLabel }}
          </time>
          <Popper
            v-if="canModify && !isEditing"
            trigger="click-to-toggle"
            placement="bottom-end"
          >
            <template #trigger>
              <button
                type="button"
                class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-gray-200 bg-gray-50 text-gray-600 shadow-sm transition-colors hover:border-gray-300 hover:bg-white hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1"
                aria-label="Comment actions"
              >
                <Fa :icon="['fas', 'ellipsis-v']" class="text-sm" />
              </button>
            </template>
            <template #default="{ close }">
              <div class="w-[200px] py-1">
                <ListGroupItem @click="startEdit(); close()">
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
      </header>

      <div v-if="isEditing" class="space-y-2">
        <div
          class="flex h-44 flex-col overflow-hidden rounded-lg border border-gray-300 bg-white shadow-sm"
        >
          <RichTextEditor
            v-model="editForm.message"
            :is-editable="!editForm.busy"
            placeholder="Edit your comment..."
            class="flex-1 overflow-hidden"
            :auto-scroll="true"
          />
        </div>
        <div class="flex justify-end gap-2">
          <button
            type="button"
            class="rounded-md px-2.5 py-1 text-xs font-medium text-gray-600 hover:bg-gray-100"
            :disabled="editForm.busy"
            @click="cancelEdit"
          >
            Cancel
          </button>
          <button
            type="button"
            class="rounded-md bg-blue-600 px-3 py-1 text-xs font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            :disabled="!canSaveEdit || editForm.busy"
            @click="saveEdit"
          >
            <Fa
              v-if="editForm.busy"
              :icon="['fas', 'spinner-third']"
              class="mr-1 inline animate-spin"
            />
            Save
          </button>
        </div>
      </div>
      <div
        v-else
        class="prose prose-sm max-w-none break-words text-sm leading-relaxed text-gray-700"
        v-html="comment.message"
      />
    </div>
  </article>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'
import { format } from 'date-fns'
import { ListGroupItem } from 'flowbite-vue'

// stores
import { authStore } from '@/stores/auth'
import { chatStore } from '@/stores/chat/chat'

// types
import type { PropType } from 'vue'
import type { Chat } from '@/types/Chat/Chat'

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue'
import RichTextEditor from '@/components/atomic-design/atoms/RichTextEditor/Default.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

const props = defineProps({
  comment: {
    type: Object as PropType<Chat>,
    required: true
  }
})

const isEditing = ref(false)
const editForm = ref<Form>(
  new Form({
    message: null
  })
)

const canModify = computed(() => {
  const authId = authStore().user?.user_id
  return authId != null && props.comment.user_id === authId
})

function isRichTextEmpty(html: string | null | undefined): boolean {
  if (html == null || html === '') return true
  const stripped = html.replace(/<p>|<\/p>|<br\s*\/?>|&nbsp;|\s/gi, '')
  return stripped.length === 0
}

const canSaveEdit = computed(
  () => !isRichTextEmpty(editForm.value.message as string)
)

const displayName = computed(
  () => props.comment.user?.profile?.full_name?.trim() || 'User'
)

const createdAtIso = computed(() => {
  const raw = props.comment.created_at
  if (!raw) return ''
  const d = new Date(raw)
  return Number.isNaN(d.getTime()) ? '' : d.toISOString()
})

const createdLabel = computed(() => {
  const raw = props.comment.created_at
  if (!raw) return ''
  const d = new Date(raw)
  if (Number.isNaN(d.getTime())) return ''
  return format(d, 'MMM d, yyyy HH:mm')
})

function startEdit() {
  editForm.value.message = props.comment.message
  isEditing.value = true
}

function cancelEdit() {
  isEditing.value = false
  editForm.value.reset()
}

async function saveEdit() {
  if (!canSaveEdit.value || editForm.value.busy) return
  try {
    await chatStore().patch(props.comment.chat_id, editForm.value)
    isEditing.value = false
    editForm.value.reset()
  } catch (error) {
    console.error('Failed to update comment:', error)
  }
}

function confirmDelete() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'This cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, delete it',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => chatStore().delete(props.comment.chat_id)
  })
}
</script>
