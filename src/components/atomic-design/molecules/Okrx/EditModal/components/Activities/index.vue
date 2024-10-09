<template>
  <div>
    <ActivityLogs :subjectType="Model.Okrx" :subjectId="props.okrx.okrx_id" class="max-h-[400px]" />
  </div>
</template>


<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// enums
import Model from '@/enum/modules/Model'


// common components
import ActivityLogs from '@/components/atomic-design/molecules/ActivityLogs/index.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})
</script>