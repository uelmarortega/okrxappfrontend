<template>
  <div class="pb-3">
    <div class="mb-3 dark:text-black-400">Describe your mood for today.</div>
    <div class="flex gap-5">
      <div
        class="cursor-pointer mood-item"
        :class="memberMood == 1 && !oneOnOne.deleted_at ? 'selected' : ''"
        @click="handleClick(1)"
        v-tippy="'Anxious'"
      >
        <img src="@/assets/images/1on1/mood/icon-anxious.svg" />
      </div>
      <div
        class="cursor-pointer mood-item"
        :class="memberMood == 2 ? 'selected' : ''"
        @click="handleClick(2)"
        v-tippy="'Sad'"
      >
        <img src="@/assets/images/1on1/mood/icon-sad.svg" />
      </div>
      <div
        class="cursor-pointer mood-item"
        :class="memberMood == 3 ? 'selected' : ''"
        @click="handleClick(3)"
        v-tippy="'Neutral'"
      >
        <img src="@/assets/images/1on1/mood/icon-neutral.svg" />
      </div>
      <div
        class="cursor-pointer mood-item"
        :class="memberMood == 4 ? 'selected' : ''"
        @click="handleClick(4)"
        v-tippy="'Smile'"
      >
        <img src="@/assets/images/1on1/mood/icon-smile.svg" />
      </div>
      <div
        class="cursor-pointer mood-item"
        :class="memberMood == 5 ? 'selected' : ''"
        @click="handleClick(5)"
        v-tippy="'Laugh'"
      >
        <img src="@/assets/images/1on1/mood/icon-laugh.svg" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref, watch, computed } from 'vue'

// types
import type { Session } from '@/types/Session/Session'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// stores
import { sessionStore } from '@/stores/session/session'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// states
const form = ref<Form>(
  new Form({
    meta: null
  })
)
const model = ref()
let abortController: AbortController

// computed
const memberMood = computed(() => props.session.meta?.member_mood)

// methods
function handleClick(mood: number) {
  if (props.oneOnOne.deleted_at) {
    return
  }

  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  form.value.meta = {
    ...props.session.meta,
    member_mood: mood
  }

  sessionStore().patch(props.session.session_id, form.value, abortController, true)
}

watch(
  () => memberMood.value,
  () => {
    model.value = memberMood.value
  },
  { immediate: true }
)
</script>
<style scoped lang="scss">
.mood-item {
  position: relative;

  &.selected {
    &::after {
      content: '';
      position: absolute;
      height: 10px;
      width: 10px;
      border-radius: 50%;
      background-color: #4D11F6;
      top: calc(100% + 5px);
      left: 50%;
      transform: translateX(-50%);
    }
  }
}
</style>
