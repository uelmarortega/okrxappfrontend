<template>
  <div>
    <div>
      <HuddleSearchSelect ref="huddleSelect" :query="query" id="client" @selectedItem="handleSelectedItem"
        :placeholder="'Select Huddle Group'" @clearItem="removeSelectedItem" useSlot>
        <template v-slot:default="item">
          <div class="block space-y-1">
            <p :class="{ 'text-primary font-semibold': item.huddle_id == currentHuddle?.huddle_id }">{{ item.name }}</p>
            <p class="text-sm text-gray-500" :class="{ 'text-primary': item.huddle_id == currentHuddle?.huddle_id }">{{
        item.huddle_users.length }} team members</p>
          </div>
        </template>
      </HuddleSearchSelect>
    </div>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, type PropType, onMounted, nextTick } from 'vue'

//common components
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'
import type { Huddle } from '@/types/Huddle/Huddle';

defineProps({
  huddle: {
    type: Object as PropType<Huddle>,
  },
  query: {
    type: Object,
    default: () => ({})
  },
})

// state
const emits = defineEmits(['isSelectedLoading', 'selectedHuddle'])

const currentHuddle: any = ref(null)
const huddleSelect = ref<InstanceType<typeof HuddleSearchSelect>>()
const storedHuddle = ref(JSON.parse(localStorage.getItem('dashboard_active_huddle') || 'null'));


function handleSelectedItem(data: any) {
  currentHuddle.value = data
  emits('isSelectedLoading', true)

  setTimeout(() => {
    window.localStorage.setItem('dashboard_active_huddle', JSON.stringify(data));
    emits('isSelectedLoading', false)
  }, 1000);

  nextTick(() => {
    emits('selectedHuddle', data)
  })
}

function removeSelectedItem() {
  currentHuddle.value = null
  window.localStorage.removeItem('dashboard_active_huddle')
}

onMounted(() => {
  if (storedHuddle.value) {
    huddleSelect.value?.select(storedHuddle.value)
  }
})

</script>