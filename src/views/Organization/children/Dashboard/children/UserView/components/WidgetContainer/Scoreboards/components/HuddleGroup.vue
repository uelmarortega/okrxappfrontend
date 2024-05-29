<template>
  <div>
    <div
      class="border bg-white items-center ease-in-out duration-100 relative hover:shadow-md rounded p-2 pl-3 mb-2 cursor-pointer"
      v-for="(item, index) in visibleItems" :key="index" @click="huddleSelected(item)"
      :class="{ 'border-primary': item.huddle_id == activeHuddle?.huddle_id || item.huddle_id == onLoadHuddle }">

      <div class="grow relative h-[42px]">
        <div class="w-full flex items-center">
          <div class="font-medium grow text-ellipsis whitespace-nowrap overflow-hidden">
            {{ item.name }}
          </div>
        </div>
        <div class="">
          <div class="grow text-slate-400 text-[.7rem] relative">
            <div class="flex items-center">
              <HuddleMembers :huddle="item" />
            </div>
          </div>
        </div>
      </div>

    </div>
    <div class="text-center">
      <button v-if="remainingItems.length" @click="loadMore" class="transparent text-base text-primary text-center">View
        more</button>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted, watch } from 'vue';

//type
import type { User } from '@/types/User/User';

// relative components
import HuddleMembers from './components/HuddleMembers.vue'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  },
  huddleItems: {
    type: Array,
    required: true
  },
  isLoading: {
    type: Boolean,
  },
  huddleCount: {
    type: Number,
    required: true
  },
  onLoadHuddle: {
    type: Number,
  }
})

interface ActiveHuddle {
  huddle_id: number,
}

const emits = defineEmits(['huddleSelected'])

const visibleItems = ref<any[]>([])
const loadMoreCount = ref(5)
const activeHuddle = ref<ActiveHuddle>()

const remainingItems = computed(() => {
  return props.huddleItems.slice(visibleItems.value.length)
})

function huddleSelected(huddle: any) {
  activeHuddle.value = huddle
  emits('huddleSelected', huddle)
}

function loadMore() {
  const currentLength = visibleItems.value.length
  const newItems = props.huddleItems.slice(currentLength, currentLength + loadMoreCount.value)
  visibleItems.value = [...visibleItems.value, ...newItems]
}

onMounted(() => {
  visibleItems.value = props.huddleItems.slice(0, loadMoreCount.value);
});

watch(() => props.huddleItems, (newItems) => {
  visibleItems.value = newItems.slice(0, loadMoreCount.value);
});
</script>