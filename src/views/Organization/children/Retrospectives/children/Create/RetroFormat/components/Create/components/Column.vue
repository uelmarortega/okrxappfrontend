<template>
  <VueDraggableNext
    v-show="columns.length"
    class="w-full inline-flex gap-x-2"
    :list="columns"
    @change="$emit('sorted', columns)"
    v-bind="dragOptions"
    @start="isDragging = true"
    @end="isDragging = false"
  >
    <transition-group type="transition" name="flip-list">
      <div
        class="bg-[#f2f2f2] w-[300px] align-middle h-[100px] rounded-md py-2 px-3 border relative whitespace-nowrap dark:border-gray-600 dark:bg-black-800"
        v-for="(column, index) in columns"
        :key="index"
        @mouseover="hoveredDiv = column.temp_id"
        @mouseleave="hoveredDiv = null"
      >
        <div class="flex">
          <div class="flex items-start gap-x-1 grow">
            <div v-if="column.img">
              <img
                :alt="column.description"
                :src="`${column.img}`"
                class="w-[50px] h-[50px] border border-gray-100 dark:border-none"
              />
            </div>
            <div class="grow">
              <h5
                class="mb-0 overflow-ellipsis whitespace-nowrap overflow-hidden dark:text-black-400"
                :class="[column.img ? 'w-48' : 'w-60']"
                :id="'column_name_' + index"
                v-tippy="{
                  content: `<span class='capitalize text-sm'>${column.name} </span>`,
                  placement: 'top'
                }"
              >
                {{ column.name }}
              </h5>
              <div
                class="text-gray-500 text-sm line-clamp-3 absolute whitespace-break-spaces"
                :id="'column_description_' + index"
                v-tippy="{
                  content: `<span class='capitalize text-sm'>${column.description} </span>`,
                  placement: 'bottom'
                }"
              >
                {{ column.description }}
              </div>
            </div>
          </div>
          <div class="ml-auto">
            <Dropdown text="left" placement="left" class="!absolute right-2">
              <template #trigger>
                <span class="cursor-pointer px-1 dark:text-black-400 dark:hover:text-white">
                  <Fa :icon="['fas', 'ellipsis']"></Fa>
                </span>
              </template>
              <ListGroup class="!w-28 absolute -left-[84px] top-[20px] flex flex-col">
                <ListGroupItem @click="openEditModal(column)" class="dark:bg-black-600 dark:hover:bg-black-700">
                  <template #prefix>
                    <Fa :icon="['fal', 'pen']"></Fa>
                  </template>
                  Edit
                </ListGroupItem>
                <ListGroupItem @click="remove(column.temp_id)" class="!text-danger dark:bg-black-600 dark:hover:bg-black-700">
                  <template #prefix>
                    <Fa :icon="['fal', 'trash-alt']"></Fa>
                  </template>
                  Remove
                </ListGroupItem>
              </ListGroup>
            </Dropdown>
          </div>
        </div>

        <div
          class="active:cursor-grabbing cursor-grab handle block absolute bg-white px-0.5 py-0.5 border translate-x-[-50%] p-[2px] top-[35%] left-0 shadow-sm dark:text-black-400 dark:hover:text-white"
          v-show="hoveredDiv === column.temp_id"
        >
          <Fa :icon="['fas', 'grip-dots-vertical']" class="text-gray-400" />
        </div>
      </div>
    </transition-group>
  </VueDraggableNext>
  <ColumnModal ref="editColumnModal" :form="selectedColumn" :templates="form.templates" title="Edit Column" @submit="edit" />
</template>

<script setup>
import { VueDraggableNext } from 'vue-draggable-next'
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import ColumnModal from './ColumnModal.vue'
import Swal from 'sweetalert2'

import { computed, ref } from 'vue'

defineProps({
  columns: {
    type: Array,
    required: true
  },
  form: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['removed', 'edited'])

const selectedColumn = ref(new Form())
const editColumnModal = ref(null)
const hoveredDiv = ref(null)
const dragOptions = computed(() => {
  return {
    animation: 0,
    group: 'retro_column',
    disabled: false,
    ghostClass: 'ghost'
  }
})

function remove(temp_id) {
  Swal.fire({
    title: `Remove Column`,
    text: 'Are you sure?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Confirm',
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result) => {
    if (result.isConfirmed) {
      emit('removed', temp_id)
      Swal.close()
    }
  })
}

function edit(column) {
  emit('edited', column)
}

function openEditModal(column) {
  if (editColumnModal.value) {
    selectedColumn.value = new Form(column)
    editColumnModal.value.show()
  }
}
</script>

<style scoped>
.flip-list-move {
  transition: transform 0.5s;
}

.no-move {
  transition: transform 0s;
}

.ghost {
  opacity: 0.5;
  background: #c8ebfb;
}
</style>
