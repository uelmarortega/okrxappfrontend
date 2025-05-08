<template>
  <Popper ref="popper" trigger="click-to-toggle">
    <template #trigger>
      <Button color="light" class="rounded-md py-[0.4rem] px-[1rem] dark:!bg-black-600 dark:focus:ring-0" size="xs">
        <span class="cursor-pointer text-[12px]">
          <Fa :icon="['fas', 'ellipsis-v']"></Fa>
        </span>
      </Button>
    </template>
    <template #default>
      <div class="w-[200px] text-sm dark:text-white">
        <list-group-item @click="view">
          <template #prefix>
            <Fa :icon="['fad', 'archive']"></Fa>
          </template>
          View Archived
        </list-group-item>
      </div>
    </template>
  </Popper>
</template>
<script setup lang="ts">
// npm dependencies
import { ListGroupItem } from 'flowbite-vue'
import { Button } from 'flowbite-vue'
import { useRouter } from 'vue-router';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';

const router = useRouter()

// functions
function view() {
  router.push({ name: 'win_win_reports.trash' })
}
</script>