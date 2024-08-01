<template>
  <div>
    <!-- @vue-ignore -->
    <Snapshot :oneOnOne="oneOnOne" :form="form" :activities="activities" :perDayProductivities="perDayProductivities"
      :oneOnOneUser="member" :isLoading="isLoading" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// relative components
import Snapshot from './components/List/index.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  form: {
    type: Object,
    required: true
  },
  activities: {
    type: Object,
    required: true
  },
  perDayProductivities: {
    type: Array,
  },
  isLoading: {
    type: Boolean
  }
})

const oneOnOneUsers = computed(() =>
  oneOnOneUserStore().entries.filter(
    (entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id
  )
)
const member = computed(() => oneOnOneUsers.value?.find((entry: any) => entry.role === 'member'))
</script>