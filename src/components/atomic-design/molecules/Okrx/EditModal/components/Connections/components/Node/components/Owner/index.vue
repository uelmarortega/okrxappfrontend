<template>
  <div>
    <User v-if="okrx.okrxable_type === 'user' || okrx.okrxable_type === 'user-kpi'" :user="user!" />
    <Huddle v-if="okrx.okrxable_type === 'huddle' || okrx.okrxable_type === 'huddle-kpi'" :huddle="huddle!" />
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, onMounted, computed } from 'vue';

// types
import type { Okrx } from '@/types/Okrx/Okrx'

//related components
import User from './components/User.vue';
import Huddle from './components/Huddle.vue';


// store
import { userStore } from '@/stores/user'
import { huddleStore } from '@/stores/huddle/huddle'

// relative components
import Model from '@/enum/modules/Model';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },

})

const user = computed(() => {
  return props.okrx.okrxable_type === 'user' || props.okrx.okrxable_type === 'user-kpi' ?
    userStore().entries.find((i) => i.user_id === props.okrx.okrxable_id) : null
})

const huddle = computed(() => {
  return props.okrx.okrxable_type === 'huddle' || props.okrx.okrxable_type === 'huddle-kpi' ?
    huddleStore().entries.find((i) => i.huddle_id === Number(props.okrx.okrxable_id)) : null
})

onMounted(async () => {
  switch (props.okrx.okrxable_type) {
    case Model.Huddle:
      await huddleStore().find(props.okrx.okrxable_id, {
        eager_loads: ['huddleUsers.user.profile'],
      }, undefined, true)
      break
    case Model.User:
      await userStore().find(props.okrx.okrxable_id, {
        eager_loads: ['profile'],
      }, undefined, true)
      break
  }

})

</script>