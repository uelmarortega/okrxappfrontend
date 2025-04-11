<template>
  <div class="create">
    <input ref="input" @keydown.enter="handleEnter" @change="handleChange" :disabled="form.busy || isReadonly"
      v-model="form.title" class="textbox dark:!text-white" placeholder="Enter your priority" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue';
import { format } from 'date-fns';

// stores
import { sessionStore } from '@/stores/session/session';
import { taskPriorityStore } from '@/stores/task/task_priority';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true,
  },
  priority: {
    type: String,
    required: true
  },
  taskPriorityHistoryId: {
  },
  order: {
    type: Number,
    default: 1
  },
  date: {
    type: Date,
    required: true
  },
  isReadonly: {
    type: Boolean
  },
})

// state
const form = ref(new Form({
  title: null,
  priority_date: null,
  priority: null,
  task_type: 'task',
  order: null,
  user_id: null,
  huddle_id: null,
  status: 'today',
  eager_loads: ['task']
}))

const emits = defineEmits(['created'])

// state
const input = ref<HTMLInputElement>()

// functions
function handleEnter() {
  emits('created')
}
function handleChange() {
  if (!form.value.busy) {
    submit()
  }

}
function submit() {
  form.value.user_id = sessionStore().meta?.current_user_id
  form.value.huddle_id = props.huddle.huddle_id
  form.value.priority = props.priority
  form.value.priority_date = format(props.date, 'yyyy-MM-dd')
  form.value.order = props.order

  taskPriorityStore().post(form.value)
    .then(() => {
      form.value.reset()
    })
}
function focus() {
  input.value?.focus()
}

defineExpose({
  focus
})
</script>
<style lang="scss" scoped>
.textbox {
  background: transparent;
  border: none;
  border-bottom: 1px solid #c8c8c8;
  outline: none;
  padding: 5px 10px;
  font-size: 12px;
  transition: 200ms ease all;
  width: 100%;

  &::placeholder {
    color: transparent !important;
  }

  &:focus,
  &:not(:placeholder-shown) {
    background: white;
    border-bottom-color: var(--primary);

    &::placeholder {
      color: #afafaf !important;
    }
  }

  &:focus {
    box-shadow: 0 0.125rem 0.25rem 0 rgb(11 21 62 / 20%) !important;
  }

  &:disabled {
    border-bottom-color: #d9d9d9;
  }

  .dark &:disabled {
    border-bottom-color: #787E95;
  }
}

.dark .textbox {
  &:focus {
    color: #9ca3af;
    background: #4b5563;
  }
}
</style>