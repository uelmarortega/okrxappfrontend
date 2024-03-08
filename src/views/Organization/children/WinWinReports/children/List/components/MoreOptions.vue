<template>
  <Popper ref="popper" trigger="click-to-toggle">
    <template #trigger>
      <Button variant="light">
        <span class="cursor-pointer px-1">
          <Fa :icon="['fas', 'ellipsis-v']"></Fa>
        </span>
      </Button>
    </template>
    <template #default>
      <div class="w-[200px]">
        <list-group-item @click="view">
          <template #prefix>
            <Fa :icon="['fad', 'trash-list']"></Fa>
          </template>
          View Trash
        </list-group-item>
      </div>
    </template>
  </Popper>
</template>
<script setup lang="ts">
// npm dependencies
import { ListGroupItem } from 'flowbite-vue'
import { useRouter } from 'vue-router';

// common components
import Button from '@/components/atomic-design/atoms/Button.vue';
import Popper from '@/components/atomic-design/atoms/Popper.vue';

const router = useRouter()

// functions
function view() {
  router.push({ name: 'win_win_reports.trash' })
}
</script>