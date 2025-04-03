<template>
  <div>
    <div class="mb-2 dark:text-black-400">New ways you used AI</div>
    <div class="space-y-3">
      <template v-for="(way, index) in ways" :key="index">
        <Input 
          @change="addNewWays($event.target.value, way.order)" 
          inputClass="text-sm" 
          v-model="way.value"
        />
      </template>
    </div>

    <AddItem @addWay="addWay" />

    <NewWaysYouUsedAICoaching v-if="isAICoachingShown" :session="session" />
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { type PropType, ref, watch, reactive } from 'vue';

//atomic components
import Input from '@/components/atomic-design/atoms/Input.vue';

//relative components
import AddItem from './components/AddItem.vue';
import NewWaysYouUsedAICoaching from '../Coaching/NewWaysYouUsedAICoaching.vue'

//stores
import { sessionStore } from '@/stores/session/session';

//type
import type { Session } from '@/types/Session/Session';

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  isAICoachingShown: {
    type: Boolean
  }
});

const form = ref(new Form({ meta: null }));

const ways = reactive<Array<{ value: string, order: number }>>([
  { value: '', order: 1 },
  { value: '', order: 2 },
  { value: '', order: 3 }
]);


let abortController: AbortController;

function addNewWays(value: string, order: number) {
  if (abortController) abortController.abort();
  abortController = new AbortController();

  const updatedWays = mergeWays({ value, order });

  form.value.meta = { ...props.session.meta, new_ways_ai: updatedWays };

  sessionStore().patch(props.session.session_id, form.value, abortController, true);
}

function mergeWays(data: { value: string, order: number }) {
  if (!props.session.meta?.new_ways_ai || props.session.meta.new_ways_ai.length === 0) {
    return [data];
  }

  let waysList = [...props.session.meta.new_ways_ai];
  let existingWay = waysList.find(way => way.order === data.order);

  if (existingWay) {
    Object.assign(existingWay, data);
  } else {
    waysList.push(data);
  }

  return waysList.filter(way => way.value.trim() !== ''); // Remove empty values
}

function addWay() {
  const newOrder = ways.length + 1;
  ways.push({ value: '', order: newOrder });
}

watch(
  () => props.session.meta?.new_ways_ai,
  (newData) => {
    const existingWays = newData && newData.length > 0 ? newData : [];
    
    // Ensure at least 3 default fields exist
    for (let i = 1; i <= 3; i++) {
      if (!existingWays.some((way: { value: string; order: number }) => way.order === i)) {
        existingWays.push({ value: '', order: i });
      }
    }

    ways.splice(
      0,
      ways.length,
      ...existingWays.sort((a: { order: number }, b: { order: number }) => a.order - b.order)
    );

  },
  { immediate: true }
);
</script>
