<template>
  <div>
    <div>
      <HuddleSearchSelect ref="huddleSelect" :query="query" id="client" @selectedItem="handleSelectedItem"
        :placeholder="'Select Huddle Group'" @clearItem="removeSelectedItem" useSlot>
        <template v-slot:default="item">
          <div class="block space-y-1">
            <p class="dark:text-white" :class="{ 'text-primary font-semibold dark:text-white': item.huddle_id == currentHuddle?.huddle_id }">{{ item.name }}</p>
            <p class="text-sm text-gray-500 dark:text-black-400" :class="{ 'text-primary dark:text-white': item.huddle_id == currentHuddle?.huddle_id }">{{
        item.huddle_users.length }} team members</p>
          </div>
        </template>
      </HuddleSearchSelect>
    </div>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { ref, computed, type PropType, onMounted, nextTick } from 'vue'

// store
import { authStore } from '@/stores/auth'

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
const currentOrganizationId = computed(() => authStore().currentOrganization.organization_id)
const storedHuddle = ref(JSON.parse(localStorage.getItem(`dashboard_active_huddle_${currentOrganizationId.value}`) || 'null'));
function handleSelectedItem(data: any) {
  currentHuddle.value = data
  emits('isSelectedLoading', true)

  setTimeout(() => {
    window.localStorage.setItem(`dashboard_active_huddle_${currentOrganizationId.value}`, JSON.stringify(data));
    emits('isSelectedLoading', false)
  }, 1000);

  nextTick(() => {
    emits('selectedHuddle', data)
  })
}

function removeSelectedItem() {
  currentHuddle.value = null
  window.localStorage.removeItem(`dashboard_active_huddle_${currentOrganizationId.value}`)
}

onMounted(() => {
  if (storedHuddle.value) {
    huddleSelect.value?.select(storedHuddle.value)
  }
})

</script>