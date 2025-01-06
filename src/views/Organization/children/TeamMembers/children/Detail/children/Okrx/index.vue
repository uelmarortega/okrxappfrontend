<template>
      <div class="scoreboards relative h-full mx-auto w-full px-[100px]">
        <div class="w-full pt-[50px] pb-[200px]">
            <div class="text-lg">OKRx Scoreboards</div>
            <div class="py-3 flex w-[95%] justify-between ">
                <ButtonGroup v-model="selectedScoreboardStatus" :options="scoreboardStatus" size="sm" class="mr-3 w-[250px]" />
                <Button class="rounded-md " size="sm" @click="create"><Fa :icon="['fal', 'plus']" class="mr-1 fa-lg" /> Add Okrx</Button>
            </div>
            <Brainstorm v-if="selectedScoreboardStatus === 'active'" class="w-[94%]"
                ref="userBrainstorm" :okrxable-id="current_member.user_id" okrxable-type="user"
                :mode="'okrx-display-user'" />
            <RetiredOkrxs v-if="selectedScoreboardStatus === 'retired'" class="w-[80%]"
                :okrxable-id="current_member.user_id"
                :okrxable-type="'user'" />
        </div>
      </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'
// common components
import ButtonGroup from '@/components/atomic-design/atoms/ButtonGroups.vue'
// common components
import Brainstorm from '@/components/atomic-design/molecules/Okrx/Brainstorm/index.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
import RetiredOkrxs from './components/RetiredOKRx.vue'
//type
import type { User } from '@/types/User/User';

defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})

const selectedScoreboardStatus = ref('active')

const scoreboardStatus = [
  { label: 'Active Scoreboards', value: 'active' },
  { label: 'Retired', value: 'retired' },
]

// state
const userBrainstorm = ref<InstanceType <typeof Brainstorm>>()

// methods
function create() {
   userBrainstorm.value?.focusCreate()
}

</script>
<style lang="scss" scoped>
.scoreboards {
  .main-panel,
  .right-panel {
    position: absolute;
    height: 100%;
    transition: 200ms ease all;
  }

  .main-panel {
    top: 0px;
    left: 0px;
    right: 50px;
  }

  .right-panel {
    top: 0px;
    right: 0px;
    width: 50px;
  }

  &.expanded-right-panel {
    .main-panel {
      right: 450px;
    }
    .right-panel {
      width: 450px;
    }
  }
}
</style>