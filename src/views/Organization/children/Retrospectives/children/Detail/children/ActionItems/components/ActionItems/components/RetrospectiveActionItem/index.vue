<template>
  <div class="bg-white mb-2 p-3 rounded hover:shadow">
    <div v-if="isEditing">
      <Textarea ref="vTextarea" @keydown.enter.prevent="submit" v-model="form.title" />
    </div>
    <div class="flex" v-else>
      <div>
        {{ retrospectiveActionItem.title }}
      </div>
      <div class="ml-auto pl-3">
        <Options @edit="handleEdit" :retrospective-action-item="retrospectiveActionItem" />
      </div>
    </div>
    <div class="flex">
      <div v-if="user" class="flex mt-3 items-center">
        <div>
          <UserAvatarVue :user="user" />
        </div>
        <div class="ml-3">
          <div>{{ user.profile?.full_name }}</div>
        </div>
      </div>
      <div v-if="isEditing" class="ml-auto mt-2 flex items-center">
        <div>
          <button @click="isEditing = false" class="text-danger p-2">
            Cancel
          </button>
        </div>
        <div>
          <Button @click="submit" size="sm">
            Submit
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, nextTick } from 'vue';
import { Button } from 'flowbite-vue';

// types
import type { RetrospectiveActionItem } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveActionItem';

// stores
import { userStore } from '@/stores/user';
import { retrospectiveEntryStore } from '@/stores/retrospective/retrospective_entry';

// common components
import UserAvatarVue from '@/components/atomic-design/molecules/UserAvatar.vue';

// relative components
import Options from './components/Options.vue'
import Textarea from '@/components/atomic-design/atoms/Textarea.vue';
import { retrospectiveActionItemStore } from '@/stores/retrospective/retrospective_action_item';

const props = defineProps({
  retrospectiveActionItem: {
    type: Object as PropType<RetrospectiveActionItem>,
    required: true
  }
})

// state
const isEditing = ref(false)
const form = ref<Form>(new Form({
  title: null
}))
const vTextarea = ref<InstanceType <typeof Textarea>>()

// computed
const user = computed(() => userStore().entries.find(i => i.user_id === props.retrospectiveActionItem.user_id))

// methods
function handleEdit() {
  isEditing.value = true
  nextTick(() => {
    vTextarea.value?.focus()
    form.value.fill(props.retrospectiveActionItem)
  })
}
function submit() {
  retrospectiveActionItemStore().patch(props.retrospectiveActionItem.retrospective_action_item_id, form.value, null, true)
  isEditing.value = false
}
</script>