<template>
  <div class="flex gap-5">
    <div class="cursor-pointer mood-item" :class="memberMood == 1 ? 'selected' : ''" @click="handleClick(1)"
      v-tippy="'Anxious'">
      <img src="@/assets/images/1on1/mood/icon-anxious.svg" />
    </div>
    <div class="cursor-pointer mood-item" :class="memberMood == 2 ? 'selected' : ''" @click="handleClick(2)"
      v-tippy="'Sad'">
      <img src="@/assets/images/1on1/mood/icon-sad.svg" />
    </div>
    <div class="cursor-pointer mood-item" :class="memberMood == 3 ? 'selected' : ''" @click="handleClick(3)"
      v-tippy="'Neutral'">
      <img src="@/assets/images/1on1/mood/icon-neutral.svg" />
    </div>
    <div class="cursor-pointer mood-item" :class="memberMood == 4 ? 'selected' : ''" @click="handleClick(4)"
      v-tippy="'Smile'">
      <img src="@/assets/images/1on1/mood/icon-smile.svg" />
    </div>
    <div class="cursor-pointer mood-item" :class="memberMood == 5 ? 'selected' : ''" @click="handleClick(5)"
      v-tippy="'Laugh'">
      <img src="@/assets/images/1on1/mood/icon-laugh.svg" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

const props = defineProps({
  form: {
    type: Form,
    required: true
  }
})

// computed
const memberMood = computed(() => props.form.meta?.member_mood)

// methods
function handleClick(mood: number) {
  props.form.meta = {
    ...props.form.meta,
    member_mood: mood
  }
}
</script>
<style scoped lang="scss">
.mood-item {
  position: relative;

  img {
    width: 30px;
  }

  &.selected {
    img {
      --tw-ring-opacity: 1;
      --tw-ring-offset-width: 2px;
      --tw-ring-color: #4D11F6;
      --tw-ring-offset-color: #f8fafc;
      --tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);
      --tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);
      box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000);
      border-radius: 50%;
    }
  }
}
</style>
