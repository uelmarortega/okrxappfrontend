<template>
  <div>
    <dropdown text="Bottom" placement="left">
      <template #trigger>
        <span class="cursor-pointer px-1">
          <Fa :icon="['fas', 'ellipsis-v']"></Fa>
        </span>
      </template>
      <list-group>
        <list-group-item @click="edit" class="dark:bg-black-600">
          <template #prefix>
            <Fa :icon="['fal', 'pen']"></Fa>
          </template>
          Edit
        </list-group-item>
      </list-group>
    </dropdown>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import type { PropType } from 'vue';
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import { useRouter } from 'vue-router';

// types
import type { Huddle } from '@/types/Huddle/Huddle'

defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})

const router = useRouter()

// functions
function edit() {
  router.push({ name: 'huddles.edit' })
}
</script>
