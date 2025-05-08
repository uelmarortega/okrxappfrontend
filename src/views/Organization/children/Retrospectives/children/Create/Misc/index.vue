<template>
  <div>
    <h6 class="font-normal text-gray-900 leading-normal dark:text-white">Misc</h6>
    <h6 class="font-normal text-gray-600 leading-normal mb-4 dark:text-black-400">
      Additional settings for this retro
    </h6>
    <div class="flex gap-x-4">
      <div>
        <YesNoToggleVue v-model="form.is_anonymous_entries" />
      </div>
      <div>
        <h6 class="font-normal text-gray-900 leading-normal dark:text-black-400">
          Make the comments/entries anonymous
        </h6>
        <h6 class="font-normal text-gray-600 leading-normal mb-4 dark:text-black-400/80">
          Participants will post their comments/entries anonymously.
        </h6>
      </div>
    </div>
    <Integration :form="form" />
  </div>
</template>

<script setup lang="ts">
import YesNoToggleVue from '@/components/atomic-design/atoms/YesNoToggle.vue'
import Integration from '@/components/atomic-design/molecules/Schedule/Integration.vue'

defineProps({
  form: {
    type: Object,
    required: true
  }
})
</script>
