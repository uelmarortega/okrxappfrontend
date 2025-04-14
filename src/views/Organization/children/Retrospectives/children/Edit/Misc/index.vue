<template>
  <div>
    <h6 class="font-normal text-gray-900 leading-normal dark:text-white">Misc</h6>
    <h6 class="font-normal text-gray-600 leading-normal mb-4 dark:text-black-400">
      Additional settings for this retro
    </h6>
    <div class="flex gap-x-4">
      <div>
        <YesNoToggleVue v-model="is_anonymous_entries" />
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
    <IntegrationModal class="mt-3" :scheduleId="form.schedule_id"/>
  </div>
</template>

<script setup lang="ts">
//components
import YesNoToggleVue from '@/components/atomic-design/atoms/YesNoToggle.vue'
import IntegrationModal from '@/components/atomic-design/molecules/Schedule/IntegrationModal.vue'

//dependencies
import { computed } from 'vue';
import { useRoute } from 'vue-router';

//store
import { retrospectiveStore } from '@/stores/retrospective/retrospective';

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const route = useRoute()
const is_anonymous_entries = computed({
  get() {
    return props.form.is_anonymous_entries
  },
  set(is_anonymous_entries: boolean) {
    retrospectiveStore()
      .patch(
        Number(route.params.retrospective_id),
        new Form({ is_anonymous_entries })
      )
      .then(() => {
        props.form.is_anonymous_entries = is_anonymous_entries
      })
      .catch(error => console.error(error))
  }
})
</script>
