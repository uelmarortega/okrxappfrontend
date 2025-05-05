<template>
  <dropdown text="Bottom" placement="left">
    <template #trigger>
      <button class="cursor-pointer px-1 dark:text-black-400 dark:hover:text-white">
        <Fa :icon="['fas', 'ellipsis-v']"></Fa>
      </button>
    </template>
    <list-group>
      <list-group-item @click="$emit('edit')" class="dark:bg-black-600">
        <template #prefix>
          <Fa :icon="['fal', 'pen']"></Fa>
        </template>
        Edit
      </list-group-item>
      <list-group-item @click="remove" class="!text-danger dark:bg-black-600">
        <template #prefix>
          <Fa :icon="['fal', 'trash-alt']"></Fa>
        </template>
        Delete
      </list-group-item>
    </list-group>
  </dropdown>
</template>
<script setup lang="ts">
// npm dependencies
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import { type PropType } from 'vue'

// stores
import { retrospectiveActionItemStore } from '@/stores/retrospective/retrospective_action_item'

// types
import type { RetrospectiveActionItem } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveActionItem'

const props = defineProps({
  retrospectiveActionItem: {
    type: Object as PropType<RetrospectiveActionItem>,
    required: true
  }
})

// methods
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'This cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return retrospectiveActionItemStore().delete(
        props.retrospectiveActionItem.retrospective_action_item_id
      )
    }
  }).then((result) => {
    if (result.isConfirmed) {
      //
    }
  })
}
</script>
