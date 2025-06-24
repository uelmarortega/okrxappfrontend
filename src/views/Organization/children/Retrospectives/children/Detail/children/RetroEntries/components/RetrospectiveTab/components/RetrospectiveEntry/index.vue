<template>
  <div class="bg-white mb-2 p-3 rounded hover:shadow dark:bg-black-800">
    <div v-if="isEditing">
      <Textarea ref="vTextarea" @keydown.enter.prevent="submit" v-model="form.title" />
    </div>
    <div class="flex" v-else>
      <div class="dark:text-black-400">
        {{ retrospectiveEntry.title }}
      </div>
      <div v-if="!retrospective.deleted_at" class="ml-auto pl-3">
        <Options @edit="handleEdit" :retrospective-entry="retrospectiveEntry" />
      </div>
    </div>
    <div class="flex">
      <div v-if="user" class="flex mt-3 items-center">
        <div>
          <UserAvatarVue :user="user" />
        </div>
        <div class="ml-3">
          <div class="dark:text-white">{{ user.profile?.full_name }}</div>
        </div>
      </div>
      <div v-if="isEditing" class="ml-auto mt-2 flex items-center">
        <div>
          <button @click="isEditing = false" class="text-danger p-2">Cancel</button>
        </div>
        <div>
          <Button @click="submit" size="sm"> Submit </Button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, nextTick } from 'vue'
import { Button } from 'flowbite-vue'

// types
import type { RetrospectiveEntry } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveEntry'
import type { Retrospective } from '@/types/Retrospective/Retrospective'

// stores
import { userStore } from '@/stores/user'

// common components
import UserAvatarVue from '@/components/atomic-design/molecules/UserAvatar.vue'

// relative components
import Options from './components/Options.vue'
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'
import { retrospectiveEntryStore } from '@/stores/retrospective/retrospective_entry'

const props = defineProps({
  retrospectiveEntry: {
    type: Object as PropType<RetrospectiveEntry>,
    required: true
  },
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})

// state
const isEditing = ref(false)
const form = ref<Form>(
  new Form({
    title: null
  })
)
const vTextarea = ref<InstanceType<typeof Textarea>>()

// computed
const user = computed(() =>
  userStore().entries.find((i) => i.user_id === props.retrospectiveEntry.user_id)
)

// methods
function handleEdit() {
  isEditing.value = true
  nextTick(() => {
    vTextarea.value?.focus()
    form.value.fill(props.retrospectiveEntry)
  })
}
function submit() {
  retrospectiveEntryStore().patch(
    props.retrospectiveEntry.retrospective_entry_id,
    form.value,
    null,
    true
  )
  isEditing.value = false
}
</script>
