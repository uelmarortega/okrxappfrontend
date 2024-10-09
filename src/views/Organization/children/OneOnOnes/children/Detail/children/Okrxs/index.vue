<template>
  <div v-if="memberOneOnOneUser" class="p-4 pb-[200px]">
    <div class="mb-3 flex items-center">
      <div :class="route.name == 'one_on_one.ai_powered.insights' ? 'text-md' : 'text-lg font-semibold'">
        OKRx Scoreboards
      </div>
      <div class="ml-3">
        <Button size="sm" variant="primary" @click="create">
          + Add New
        </Button>
      </div>
    </div>
    <Brainstorm ref="brainstorm" :okrxable-id="memberOneOnOneUser.user_id" okrxable-type="user" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue';
import { useRoute } from 'vue-router'

// enums
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';

// common components
import Brainstorm from '@/components/atomic-design/molecules/Okrx/Brainstorm/index.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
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
</script>
