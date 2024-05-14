<template>
  <div>
    <Accordion title="OKRx Scoreboard">
      <div class="space-y-2 bg-white rounded">
        <div class="flex">
          <div class="w-[30%] pr-4 border-r">
            <div class="">
              <AccordionScoreboard title="By Individual" :item="1">
                <div class="space-y-4">
                  <div class="flex">
                    <ScoreboardUser :current_member="current_member" />
                  </div>
                </div>
              </AccordionScoreboard>
            </div>
            <div class="border-b my-3"></div>
            <div>
              <AccordionScoreboard title="By Huddle Group" :item="huddleLength">
                <div class="space-y-4">
                  <div class="p-3" v-if="isLoading">
                    <LoaderPlaceholder />
                  </div>
                  <div>
                    <HuddleGroup :current_member="current_member" @huddle-count="huddleCount"
                      @is-loading="checkLoading" />
                  </div>
                </div>
              </AccordionScoreboard>
            </div>
          </div>
          <div class="w-[70%] px-4 py-4">
            <div class="text-md mb-2">OKRx Scoreboards</div>
            <Brainstorm ref="userBrainstorm" :okrxable-id="current_member.user_id" okrxable-type="user"
              :mode="'okrx-display-user'" />
          </div>
        </div>
      </div>
    </Accordion>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue';

//type
import type { User } from '@/types/User/User';

// store

// common components
import Brainstorm from '@/components/atomic-design/molecules/Okrx/Brainstorm/index.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import Button from '@/components/atomic-design/atoms/Button.vue'
import Accordion from '../components/Accordion.vue'

// import RetiredOkrxs from './components/RetiredOKRx.vue'

// relative components
import AccordionScoreboard from './components/AccordionScoreboard.vue'
import ScoreboardUser from './components/User.vue'
import HuddleGroup from './components/HuddleGroup.vue'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})

// state
const userBrainstorm = ref<InstanceType<typeof Brainstorm>>()
const huddleLength = ref()
const isLoading = ref(false)

function huddleCount(item: any) {
  huddleLength.value = item
}

function checkLoading(loading: any) {
  isLoading.value = loading

  setTimeout(() => {
    isLoading.value = false
  }, 300)
}

</script>


<style scoped lang="scss">
.accordion-body {
  display: none;
}

.accordion-body.active {
  display: block;
}
</style>