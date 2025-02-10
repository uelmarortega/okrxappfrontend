<template>
  <div>
    {{ okrx.okrxable_type == 'user' ? `${user?.profile?.first_name || user?.profile?.last_name} - Individual` :
      `${huddle?.name ||
      huddle?.team_name} - Team` }}
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// enums
import Model from '@/enum/modules/Model'

// stores
import { huddleStore } from '@/stores/huddle/huddle';
import { userStore } from '@/stores/user';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})

const huddle = computed(() => huddleStore().entries.find(i => i.huddle_id == props.okrx.okrxable_id))
const user = computed(() => userStore().entries.find(i => i.user_id == props.okrx.okrxable_id))

onMounted(() => {
  if (props.okrx.okrxable_type === Model.Huddle || props.okrx.okrxable_type === 'huddle-parked') {
    huddleStore().find(props.okrx.okrxable_id, {
      huddle_id: props.okrx.okrxable_id,
      eager_loads: ['authHuddleUser']
    }, null, true)
  }
  if (props.okrx.okrxable_type === Model.User) {
    userStore().find(props.okrx.okrxable_id, {
      eager_loads: ['profile'],
    }, undefined, true)
  }
})
</script>