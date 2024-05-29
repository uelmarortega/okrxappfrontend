<template>
  <div>
    <ValueRating ref="authValueRating" class="mb-3" :user="user" :raterId="winWinClientPoc.win_win_client_poc_id" raterType="win_win_client_poc" :winWinReport="winWinReport" :winWinClientPoc="winWinClientPoc" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue';
import { onBeforeRouteLeave } from 'vue-router';

// custom types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';
import type { WinWinClientPoc } from '@/types/WinWinReport/WinWinClientPoc';

// common components
import ValueRating from '@/components/atomic-design/molecules/Tsd/ValueRating/index.vue'
import { userStore } from '@/stores/user';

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