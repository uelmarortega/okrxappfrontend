<template>
  <div v-if="link">
    <router-link ref="moreInfoLink" class="block text-inherit p-1 hover:text-primary dark:text-black-400 dark:hover:text-white" :to="link">
      <Fa :icon="['fal', 'info-circle']" class="mr-2" />
      More Info
    </router-link>
    <button @click="copyLink" class="block btn btn-sm text-left w-full p-1 dark:text-black-400">
      <Fa :icon="['fal', 'link']" class="mr-2" />
      {{ `Copy ${scheduleName()} Link` }}
    </button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, capitalize, type PropType } from 'vue'
import { useToast } from 'vue-toast-notification'
import useClipboard from 'vue-clipboard3'
import type { RouterLink } from 'vue-router'

// types
import type { Schedule } from '@/types/Schedule/Schedule'
import useModule from '@/composables/utils/useModule'
import Model from '@/enum/modules/Model'

const props = defineProps({
  schedule: {
    type: Object as PropType<Schedule>,
    required: true
  }
})

// state
const moreInfoLink = ref<InstanceType<typeof RouterLink>>()

// computed
const link = computed(() => {
  if (props.schedule.scheduleable_type === Model.Retrospective && props.schedule.is_recurring) {
    return {
      name: 'retrospective.overview',
      params: { retrospective_id: props.schedule.scheduleable_id }
    }
  }

  return useModule().getModuleLink(props.schedule.scheduleable_id, props.schedule.scheduleable_type)
})
const $toast = useToast()
const { toClipboard } = useClipboard()

function scheduleName() {
  if (props.schedule.scheduleable_type === 'one_on_one') {
    return '1on1'
  }

  if (props.schedule.scheduleable_type === 'win_win_report') {
    return 'Win:Win Agreement'
  }

  return capitalize(props.schedule.scheduleable_type)
}

// methods
function copyLink() {
  // @ts-ignore
  toClipboard(moreInfoLink.value?.$el.href)

  $toast.success('Link copied', {
    position: 'top-right'
  })
}
</script>
