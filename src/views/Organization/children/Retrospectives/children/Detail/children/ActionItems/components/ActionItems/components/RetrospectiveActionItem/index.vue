<template>
  <div class="bg-white mb-2 p-3 rounded hover:shadow">
    <div v-if="isEditing">
      <Textarea ref="vTextarea" @keydown.enter.prevent="submit" v-model="form.title" />
    </div>
    <div class="flex" v-else>
      <div class="mr-3">
        <TaskPriorityIcon v-tippy="'Task Priority'" v-if="retrospectiveActionItem.action_itemable_type == 'task_priority'" />
        <ObjectiveIcon v-tippy="'Objective'" v-else-if="retrospectiveActionItem.action_itemable_type == 'okr'" />
        <XFactorIcon v-tippy="'XFactory'" v-else-if="retrospectiveActionItem.action_itemable_type == 'xfactor'" />
      </div>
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
          <div class="truncate w-[200px]">{{ user.profile?.full_name }}</div>
          <div class="text-gray-500 text-sm  truncate w-[200px]">{{ user.profile?.role }}</div>
        </div>
      </div>
      <div v-if="!isEditing && retrospectiveActionItem.action_itemable_type == null" class="ml-auto mt-2 flex items-center">
        <div>
          <button @click="convertToTaskPriority" v-tippy="'Convert to Task Priority'" class="p-1">
            <TaskPriorityIcon />
          </button>
        </div>
        <div>
          <button @click="convertToObjective" v-tippy="'Convert to Objective'" class="p-1">
            <ObjectiveIcon />
          </button>
        </div>
        <div>
          <button @click="convertToXFactor" v-tippy="'Convert to XFactor'" class="p-1">
            <XFactorIcon />
          </button>
        </div>
      </div>
      <div v-else-if="isEditing" class="ml-auto mt-2 flex items-center">
        <div>
          <button @click="isEditing = false" class="text-danger p-2">Cancel</button>
        </div>
        <div>
          <Button @click="submit" size="sm"> Submit </Button>
        </div>
      </div>
    </div>

    <ConvertToTaskPriority ref="convertToTaskPriorityModal" :retrospectiveActionItem="retrospectiveActionItem" />
    <ConvertToObjective ref="convertToObjectiveModal" :retrospectiveActionItem="retrospectiveActionItem" />
    <ConvertToXFactor ref="convertToXFactorModal" :retrospectiveActionItem="retrospectiveActionItem" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, nextTick } from 'vue'
import { Button } from 'flowbite-vue'

// types
import type { RetrospectiveActionItem } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveActionItem'

// stores
import { userStore } from '@/stores/user'
import { retrospectiveActionItemStore } from '@/stores/retrospective/retrospective_action_item'

// common components
import UserAvatarVue from '@/components/atomic-design/molecules/UserAvatar.vue'
import TaskPriorityIcon from '@/components/atomic-design/atoms/icons/huddle/TaskPriority.vue'
import ObjectiveIcon from '@/components/atomic-design/atoms/icons/okrx/Objective.vue'
import XFactorIcon from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue'
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'

// relative components
import Options from './components/Options.vue'
import ConvertToTaskPriority from './components/ConvertToTaskPriority.vue'
import ConvertToObjective from './components/ConvertToObjective.vue'
import ConvertToXFactor from './components/ConvertToXFactor/index.vue'

const props = defineProps({
  retrospectiveActionItem: {
    type: Object as PropType<RetrospectiveActionItem>,
    required: true
  }
})

// refs
const convertToTaskPriorityModal = ref<InstanceType<typeof ConvertToTaskPriority>>()
const convertToObjectiveModal = ref<InstanceType<typeof ConvertToObjective>>()
const convertToXFactorModal = ref<InstanceType<typeof ConvertToObjective>>()
const isEditing = ref(false)
const form = ref<Form>(
  new Form({
    title: null
  })
)
const vTextarea = ref<InstanceType<typeof Textarea>>()

// computed
const user = computed(() =>
  userStore().entries.find((i) => i.user_id === props.retrospectiveActionItem.user_id)
)

// methods
function handleEdit() {
  isEditing.value = true
  nextTick(() => {
    vTextarea.value?.focus()
    form.value.fill(props.retrospectiveActionItem)
  })
}
function submit() {
  retrospectiveActionItemStore().patch(
    props.retrospectiveActionItem.retrospective_action_item_id,
    form.value,
    null,
    true
  )
  isEditing.value = false
}
function convertToTaskPriority() {
  convertToTaskPriorityModal.value?.show()
}
function convertToObjective() {
  convertToObjectiveModal.value?.show()
}
function convertToXFactor() {
  convertToXFactorModal.value?.show()
}
</script>
