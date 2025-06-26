<template>
  <div>
    <div class="mb-2 dark:text-black-400">New ways you used AI</div>
    <div class="space-y-3">
      <template v-for="(way, index) in ways" :key="index">
        <div class="relative group">
          <Input 
              :disabled="oneOnOne.deleted_at"
              @change="addNewWays($event.target.value, way.order)" 
              inputClass="text-sm"
              size="lg" 
              v-model="way.value"
            />

          <!-- Remove Button (Only shown on hover & when more than 3 fields) -->
          <div 
            v-if="ways.length > 3" 
            @click="removeWay(index)"
            class="absolute top-0 right-0 translate-x-[50%] translate-y-[-50%] text-white bg-danger h-4 w-4 rounded-full cursor-pointer flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          >
            <Fa :icon="['fal', 'times']" class="text-xs" />
        </div>
        </div>
      </template>
    </div>

    <AddItem v-if="!oneOnOne.deleted_at" @addWay="addWay" :one-on-one="oneOnOne" />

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
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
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

  return waysList; // Do not filter out blank values
}

function addWay() {
  const newOrder = ways.length + 1;
  ways.push({ value: '', order: newOrder });
}

async function removeWay(index: number) {
  ways.splice(index, 1);

  // Reorder all remaining items
  ways.forEach((way, idx) => {
    way.order = idx + 1;
  });

  // Also sync session meta (if needed)
  form.value.meta = {
    ...props.session.meta,
    new_ways_ai: [...ways]
  };

  await sessionStore().patch(props.session.session_id, form.value, abortController, true);
     // Update session.meta after saving
     props.session.meta.new_ways_ai = [...ways];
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
