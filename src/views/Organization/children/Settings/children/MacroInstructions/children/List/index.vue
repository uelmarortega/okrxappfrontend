<template>
  <div>
    <div class="mb-5">
      <div class="text-lg font-semibold">Macro Instructions</div>
      <div class="text-sm text-gray-500">
        Group of Instructions that have been compressed into a simpler form.
      </div>
    </div>

    <div class="space-y-2">
      <div class="flex border rounded" v-for="instruction in instructions" :key="instruction.name">
        <div class="p-3 px-5 border-r flex justify-center">
          <img class="block text-blue-600" :src="instruction.icon" />
        </div>
        <div class="grow p-3">
          <div class="text-lg font-semibold">{{ instruction.name }}</div>
          <div class="text-sm text-gray-500">
            {{ instruction.description }}
          </div>
        </div>
        <div class="flex items-center p-3">
          <div>
            <RouterLink
              v-slot="{ href, navigate }"
              :to="{ name: instruction.link }"
            >
              <Button :href="href" @click="navigate" size="sm" color="light"> Manage </Button>
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { Button } from 'flowbite-vue'
import { ref } from 'vue'; 

const instructions = ref([
  {
    name: '360 Degree Feedback',
    description: 'Team members receive feedback from the people who work around them.',
    icon: '/src/assets/images/macros/tsd-feedback.svg',
    link: 'settings.macro_instructions.tsd_feedback'
  },
  {
    name: '1:1 Macros',
    description: 'Streamline your workflow by customizing and organizing macros tailored to your 1:1 sessions',
    icon: '/src/assets/images/macros/1-1-macros.svg',
    link: 'settings.macro_instructions.macros'
  }
])  
</script>
