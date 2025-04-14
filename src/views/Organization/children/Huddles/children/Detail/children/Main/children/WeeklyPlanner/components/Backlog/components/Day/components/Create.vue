<template>
  <div class="create">
    <div v-if="!isAdding">
      <button @click="add" class="btn btn-sm">
        <Fa :icon="['fal', 'plus']" class="dark:text-white"/>
      </button>
    </div>
    <div v-else>
      <input :disabled="form.busy" @keydown.enter="submit" ref="input" class="textbox" placeholder="Enter task"
        v-model="form.title" />
    </div>
  </div>
</template>
<script setup lang="ts">
import { nextTick, ref, type PropType } from 'vue';
import { format } from 'date-fns';

// enums
import TaskStatus from '@/enum/modules/task/TaskStatus';

// stores
import { sessionStore } from '@/stores/session/session';
import { taskStore } from '@/stores/task/task';

// custom types
import type { Huddle } from '@/types/Huddle/Huddle';

const props = defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true,
  },
  order: {
    type: Number,
    default: 1
  },
  date: {
    type: Date,
    required: true
  },
})

// refs
const input = ref<HTMLInputElement>()
const isAdding = ref(false)
const form = ref(new Form({
  title: null,
  status: TaskStatus.Todo,
  assigned_user_id: null,
  start_date: null,
  due_date: null,
  order: null,
}))

// functions
function add() {
  isAdding.value = true

  nextTick(() => {
    input.value?.focus()
  })
}
function submit() {
  form.value.assigned_user_id = sessionStore().meta?.current_user_id
  form.value.start_date = format(props.date, 'yyyy-MM-dd')
  form.value.order = props.order

  taskStore().post(form.value)
  .then(() => {
    form.value.reset()
    nextTick(() => {
      focus()
    })
  })
}
function focus() {
  add()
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
}

.dark .textbox {
  background: #4b5563;
  color: white;
  border-bottom-color: #787E95;
}
</style>