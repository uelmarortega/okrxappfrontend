<template>
  <div>
    <div class="mb-5">
      <div class="text-lg font-semibold dark:text-white">Macro Instructions</div>
      <div class="text-sm text-gray-500 dark:text-black-400">
        Group of Instructions that have been compressed into a simpler form.
      </div>
    </div>

    <div class="flex border dark:border-gray-600 rounded">
      <div class="p-3 px-5 border-r dark:border-r-gray-600 flex justify-center">
        <img class="block" src="@/assets/images/macros/tsd-feedback.svg" />
      </div>
      <div class="grow p-3">
        <div class="text-lg font-semibold dark:text-white">360 Degree Feedback</div>
        <div class="text-sm text-gray-500 dark:text-black-400">
          Team members receive feedback from the people who work around them.
        </div>
      </div>
      <div class="flex items-center p-3">
        <div>
          <RouterLink
            v-slot="{ href, navigate }"
            :to="{ name: 'settings.macro_instructions.tsd_feedback' }"
          >
            <Button :href="href" @click="navigate" size="sm" color="light" class="dark:!bg-black-600 dark:focus:ring-0"> Manage </Button>
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { Button } from 'flowbite-vue'
</script>
