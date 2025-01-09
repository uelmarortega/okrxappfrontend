<template>
  <div v-if="okrxActivityData">
    <div>
      <div class="content">
        <ActivityLogs :subjectType="Model.Okrx" :subjectId="props.okrx?.okrx_id" class="max-h-[600px]" />
      </div>
    </div>
  </div>
  <div v-else>
    <LoaderPlaceholder />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, onMounted, watchEffect, type PropType } from 'vue'

// stores
import { useRoute } from 'vue-router'

// types
import type { Okrx } from '@/types/Okrx/Okrx';

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';
import ActivityLogs from '@/components/atomic-design/molecules/ActivityLogs/index.vue'

// relative components
import { activityStore } from '@/stores/activity/activity';
import Model from '@/enum/modules/Model';


const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

const route = useRoute()
const okrxActivityData = ref()

function fetchActivity() {
  activityStore().get({
    params: {
      subject_type: Model.Okrx,
      subject_id: props.okrx.okrx_id,
    }
  }).then((data: any) => {
    okrxActivityData.value = data
  })
}


onMounted(() => fetchActivity())

watchEffect(() => {
  if (route.params?.okrx_id) {
    fetchActivity()
  }
})

</script>