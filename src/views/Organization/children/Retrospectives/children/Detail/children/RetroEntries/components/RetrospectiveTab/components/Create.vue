<template>
  <div class="bg-white border rounded dark:bg-black-600 dark:border-gray-600">
    <div>
      <Textarea
        ref="vTextarea"
        @keydown.enter.prevent="submit"
        v-model="form.title"
        :placeholder="retrospectiveTab.placeholder"
        class="border-0 rounded-b-none relative"
        :disabled="retrospective.deleted_at"
      />
    </div>
    <div class="border-t flex p-2 dark:border-t-gray-600">
      <div v-if="user" class="flex items-center">
        <div>
          <UserAvatar :user="user" />
        </div>
        <div class="ml-2 dark:text-white">
          {{ user.profile?.full_name }}
        </div>
      </div>
      <div class="ml-auto">
        <button :disabled="form.busy" @click="form.reset()" class="text-danger p-2">Clear</button>
        <Button :disabled="form.busy" @click="submit" size="sm">
          <div class="flex">
            <Spinner color="purple" v-if="form.busy" class="mr-2" />
            Submit
          </div>
        </Button>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed } from 'vue'
import { Button, Spinner } from 'flowbite-vue'

// types
import type { RetrospectiveEntry } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveEntry'
import type { RetrospectiveTab } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveTab'
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// stores
import { authStore } from '@/stores/auth'
import { retrospectiveEntryStore } from '@/stores/retrospective/retrospective_entry'

// common components
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

const props = defineProps({
  retrospectiveTab: {
    type: Object as PropType<RetrospectiveTab>,
    required: true
  },
  retrospectiveEntries: {
    type: Array as PropType<RetrospectiveEntry[]>,
    required: true
  },
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// states
const form = ref<Form>(
  new Form({
    retrospective_tab_id: null,
    user_id: null,
    title: null,
    order: null
  })
)
const vTextarea = ref<HTMLElement>()

// computed
const user = computed(() => authStore().user)

const emits = defineEmits(['created'])

// methods
function submit() {
  if (form.value.title) {
    form.value.retrospective_tab_id = props.retrospectiveTab.retrospective_tab_id
    form.value.user_id = authStore().user?.user_id
    form.value.order = props.retrospectiveEntries.length + 1

    retrospectiveEntryStore()
      .post(form.value)
      .then(() => {
        form.value.reset()
        vTextarea.value?.focus()

        emits('created')
      })
  }
}
</script>
