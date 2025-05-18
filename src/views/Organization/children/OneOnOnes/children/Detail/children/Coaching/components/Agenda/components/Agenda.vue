<template>
  <div class="topic-item bg-white border rounded dark:bg-black-600 dark:border-gray-600 dark:text-white">
    <div class="flex items-center">
      <div class="pl-3 py-2 text-success">
        <Fa :icon="['fal', 'check']"></Fa>
      </div>
      <Input ref="input" v-if="focused" @enter="handleChange" type="text" size="sm" v-model="text"
        class="!w-[500px] ml-2" :disabled="isAcknowledged" />
      <div class="h-full flex-grow py-2 px-3" v-else @click="focus" :class="[{'text-primary' : done},{'text-slate-400':isAcknowledged}]">
        <span v-if="!done">{{ text }}</span>
        <del v-else>{{ text }}</del>
      </div>

    </div>
    <button title="Remove Agenda" @click="handleDelete" class="bg-red-500 rounded-full  remove-btn" v-if="!isAcknowledged" >
      <Fa :icon="['fal', 'times']" class="text-white" />
    </button>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, watch } from 'vue'
import Swal from 'sweetalert2'

// common components
import Input from '@/components/atomic-design/atoms/Input.vue'

const props = defineProps({
  agenda: {
    type: Object,
    required: true
  },
  isAcknowledged: {
    type: Boolean,
    required: true
  }
})

const emits = defineEmits(['storedAgenda', 'updatedAgenda', 'deletedAgenda'])
const text = ref()
const done = ref(false)
const focused = ref(false)

function handleChange() {
  setTimeout(() => {
    emits('updatedAgenda', { ...props.agenda, text: text.value, done: done.value })
    focused.value = false
  }, 100)
}

function focus() {
  if(!props.isAcknowledged){
    focused.value = true
  }
}

function handleDelete() {
  Swal.fire({
    title: `Are you sure?`,
    text: 'You are about to remove an agenda.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.close()
      emits('deletedAgenda', props.agenda)
    }
  })
}

watch(
  () => props.agenda,
  () => {
    text.value = props.agenda.text
    done.value = props.agenda.done || false
  },
  { immediate: true }
)

</script>

<style lang="scss" scoped>
.topic-item {
  position: relative;

  input {
    height: initial;
  }

  .remove-btn {
    position: absolute;
    top: 50%;
    right: 0px;
    transform: translateX(100%) translateY(-50%);
    z-index: 1;
    height: 18px;
    width: 18px;
    opacity: 0;
    transition: 200ms ease all;
  }

  &:hover {
    .remove-btn {
      transform: translateX(50%) translateY(-50%);
      opacity: 1;
    }
  }
}
</style>