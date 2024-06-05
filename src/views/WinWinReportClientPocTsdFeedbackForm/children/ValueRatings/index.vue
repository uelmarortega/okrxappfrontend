<template>
  <div>
    <ValueRating v-if="coreValues.length > 0" ref="authValueRating" class="mb-3"
      :organizationId="clientable?.organization_id" :user="user" :raterId="winWinClientPoc.win_win_client_poc_id"
      raterType="win_win_client_poc" :winWinReport="winWinReport" :winWinClientPoc="winWinClientPoc" />
    <div v-else>
      <p class="text-center text-gray-500 mt-9">No core values found for this organization yet.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue';
import { onBeforeRouteLeave } from 'vue-router';

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';
import type { WinWinClientPoc } from '@/types/WinWinReport/WinWinClientPoc';

// stores
import { userStore } from '@/stores/user';
import { clientableStore } from '@/stores/clientable/clientable';

// common components
import ValueRating from '@/components/atomic-design/molecules/Tsd/ValueRating/index.vue'
import Model from '@/enum/modules/Model';
import { coreValueStore } from '@/stores/core_value/core_value';
import { authStore } from '@/stores/auth';

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  winWinClientPoc: {
    type: Object as PropType<WinWinClientPoc>,
    required: true
  },
})

// refs
const authValueRating = ref<InstanceType<typeof ValueRating>>()

// computed
const user = computed(() => userStore().entries.find(i => i.user_id === props.winWinClientPoc.user_id))
const clientable = computed(() => clientableStore().entries.find(i => i.resource_type === Model.WinWinReport && i.resource_id === props.winWinReport.win_win_report_id))
const coreValues = computed(() => coreValueStore().entries.filter(i => i.organization_id == (clientable.value?.organization_id || authStore().currentOrganization.organization_id)))

onBeforeRouteLeave(async (to, from, next) => {
  if (authValueRating.value?.isUnsaved) {
    var result = await confirm("There are unsaved changes, do you wish to discard them?")

    if (result) {
      next()
    } else {
      return false
    }
  }
  next()
})
onMounted(() => {
  window.addEventListener('beforeunload', (event) => {
    if (authValueRating.value?.isUnsaved) {
      event.preventDefault();
      event.returnValue = '';
    }
  });
})
</script>