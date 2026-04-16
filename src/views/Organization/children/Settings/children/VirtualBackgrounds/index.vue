<template>
  <div>
    <div class="px-6 pt-6 flex items-center">
      <div class="mr-3">
        <div class="text-lg dark:text-white font-semibold">
          Virtual Backgrounds
        </div>
        <div class="text-gray-400 dark:text-black-400 text-sm">
          <template v-if="isAdmin">
            Manage virtual backgrounds for your organization.
            These backgrounds will be available to all members during video calls.
          </template>
          <template v-else>
            Virtual backgrounds set by your organization for use during video calls.
          </template>
        </div>
      </div>
    </div>

    <div class="px-6 py-4">
      <VirtualBackgroundSettings :hide-header="true" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import VirtualBackgroundSettings from '../General/components/VirtualBackgroundSettings.vue'
import usePermission from '@/composables/usePermission'

const isAdmin = computed(() => usePermission().isAdmin())
</script>
