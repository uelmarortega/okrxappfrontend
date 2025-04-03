<template>
  <div>
    <div class="text-lg !text-left mb-4 dark:text-white">New ways you used AI</div>

    <div class="space-y-3 !w-[800px]">
      <template v-for="(way, index) in ways" :key="index">
        <Input 
          @change="addNewWays($event.target.value, way.order)" 
          inputClass="text-sm"
          size="lg" 
          v-model="way.value"
          class="h-[45px] !text-md"
        />
      </template>
      <AddItem @addWay="addWay" class="!text-left" />
    </div>

    <div v-if="!isValid" class="text-danger mt-3 text-left">
      Please fill in at least one ways.
    </div>
  </div>
</template>

<script setup lang="ts">
import { type PropType, ref, watch, reactive } from 'vue'
import Input from '@/components/atomic-design/atoms/Input.vue'
import AddItem from './components/AddItem.vue'
import { sessionStore } from '@/stores/session/session'
import type { Session } from '@/types/Session/Session'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import Form from '@/lib/Form'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  }
});

const form = ref(new Form({ meta: null }));
const isValid = ref(true);

// Initialize `ways` with default of 3 items
const ways = reactive<Array<{ value: string, order: number }>>([
  { value: '', order: 1 },
  { value: '', order: 2 },
  { value: '', order: 3 }
]);

let abortController: AbortController | null = null;

function addNewWays(value: string, order: number) {
  isValid.value = true;

  if (abortController) abortController.abort();
  abortController = new AbortController();

  form.value.meta = {
    ...props.session.meta,
    new_ways_ai: mergeWays({ value, order })
  };

  sessionStore().patch(props.session.session_id, form.value, abortController, true);
}

function mergeWays(data: { value: string; order: number }) {
  const existingWays = props.session.meta?.new_ways_ai || [];

  const updatedWays = existingWays.map((way: { value: string; order: number }) =>
    way.order === data.order ? data : way
  );

  if (!existingWays.some((way: { value: string; order: number }) => way.order === data.order)) {
    updatedWays.push(data);
  }

  return updatedWays.filter((way: { value: string; order: number }) => way.value.trim() !== '');
}

function addWay() {
  ways.push({ value: '', order: ways.length + 1 });
}

async function save() {
  if (ways.some(way => way.value.trim() !== '')) {
    form.value.meta = {
      ...props.session.meta,
      new_ways_ai: [...ways]
    };

    await sessionStore().patch(props.session.session_id, form.value, abortController, true);

    // Update session.meta after saving
    props.session.meta.new_ways_ai = [...ways];

    return true;
  } else {
    isValid.value = false;
  }
  return false;
}

// Ensure there are always 3 fields and sort the ways
watch(
  () => props.session.meta?.new_ways_ai,
  (newData) => {
    if (newData) {
      // Make sure there are 3 fields
      const updatedWays = [...newData];

      // Add missing ways if fewer than 3
      while (updatedWays.length < 3) {
        updatedWays.push({ value: '', order: updatedWays.length + 1 });
      }

      ways.splice(0, ways.length, ...updatedWays.sort((a, b) => a.order - b.order));
    }
  },
  { immediate: true, deep: true }
);

defineExpose({ save });
</script>
