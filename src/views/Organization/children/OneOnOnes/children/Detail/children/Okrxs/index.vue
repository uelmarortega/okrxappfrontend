<template>
  <div v-if="memberOneOnOneUser" class="p-4 pb-[200px]">
    <div class="mb-3 flex items-center justify-between">
      <div class="flex flex-col">
        <div :class="route.name == 'one_on_one.ai_powered.insights' ? 'text-md' : 'text-lg font-semibold'">
          OKRx Scoreboards
        </div>
        <Timer macro="okrxs"/>
      </div>
      <div class="ml-3">
        <Button size="sm" variant="primary" @click="create">
          + Add New
        </Button>
      </div>
    </div>
    <Brainstorm ref="brainstorm" :okrxable-id="memberOneOnOneUser.user_id" okrxable-type="user" isXFactorAiInsightsDisplayed />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch, type PropType } from 'vue';
import { useRoute } from 'vue-router'

// enums
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user';
import { okrxStore } from '@/stores/okrx/okrx';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { Session } from '@/types/Session/Session';

// common components
import Brainstorm from '@/components/atomic-design/molecules/Okrx/Brainstorm/index.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
import Timer from '../../components/Timer.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
  },
})

// computed
const memberOneOnOneUser = computed(() => oneOnOneUserStore().entries.find((i) => i.one_on_one_id === props.oneOnOne.one_on_one_id && i.role === OneOnOneUserRole.Member))

// state
const route = useRoute()
const brainstorm = ref<InstanceType<typeof Brainstorm>>()

// methods
function create() {
  brainstorm.value?.focusCreate()
}

watch(() => props.session, () => {
  okrxStore().setCurrentSession(props.session)
}, { immediate: true })
</script>
