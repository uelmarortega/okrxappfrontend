<template>
  <div>
    <div class="border-b dark:border-gray-600 p-3">
      <label class="mb-1 text-gray-600">Select Member</label>
      <SearchSelect ref="searchSelect" @selectedItem="handleSelectedItem" @clearItem="removeSelectedItem" />
    </div>
    <div v-if="currentUser" class="p-3">
      <label class="text-gray-600">Select from {{ currentUser.profile.first_name }}'s {{ okrxStore().isKpi(okrx) ? 'KPI'
        : 'Scoreboard' }}</label>
      <BrainstormSelect ref="userBrainstorm" :okrxable-id="currentUser.user_id" :okrxable-type="okrxableType"
        class="mt-4" :form="form" :isRecipient="isRecipient" :okrx="okrx" @selected="selectedOkrxFinal" />
    </div>
    <div v-else class="p-3 text-muted text-center">
      <div class="p-2 border-dashed rounded bg-light dark:bg-gray-800 dark:text-white">
        Please select a team member
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
//npm dependencies
import { computed, ref, type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

//common components
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'
import BrainstormSelect from './BrainstormSelect/index.vue'

// store
import { okrxStore } from '@/stores/okrx/okrx'

const props = defineProps({
  form: {
    type: Object,
    required: true
  },
  isRecipient: {
    type: Boolean,
    default: false
  },
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})

const emits = defineEmits(['selected'])

const okrxableType = computed(() => {
  if (okrxStore().isKpi(props.okrx)) {
    return 'user-kpi'
  } else {
    return 'user'
  }
})

const currentUser: any = ref(null)
function handleSelectedItem(data: any) {
  currentUser.value = data
}

function removeSelectedItem() {
  currentUser.value = null
}

function selectedOkrxFinal(value: any) {
  emits('selected', value)
}
</script>