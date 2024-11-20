<template>
  <!-- Overview -->
  <div :class="{ 'py-5': route.name === 'one_on_one.ai_powered.insights' }">

    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse" /> Coaching Log Overview
        </div>
      </div>

      <!-- Edit and Action Buttons -->
      <!-- <div>
        <Button v-if="!isEditing" @click="startEditing" size="xs" color="light" class="rounded-md">
          <Fa :icon="['fal', 'pen']" class="mr-1"></Fa> Edit
        </Button>
        <div v-if="isEditing" class="flex space-x-2">
          <Button @click="cancelEdit" size="xs" color="light" class="rounded-md">Cancel</Button>
          <Button @click="saveEdit" :disabled="!isChanged" size="xs" color="default" class="rounded-md">
            <span class="inline-flex items-center">
              Save
              <Spinner v-if="isSaving" class="ml-1" size="3" />
            </span>
          </Button>
        </div>
      </div> -->

    </div>

    <!-- Content Display or Edit Mode -->
    <!-- <div v-if="isEditing" class="text-base">
      <Textarea rows="2" debounce="500" v-model="form.content" autoResize />
    </div>
    <div v-else class="text-base">
      {{ aiInsight?.content }}
    </div> -->

  </div>
</template>
<script lang="ts" setup>
// npm dependencies
import { ref, type PropType, onMounted, type Ref, onActivated } from 'vue'
// import { Button, Spinner } from 'flowbite-vue';
import { useRoute } from 'vue-router'
import { format } from 'date-fns'

// enums
// import AiInsightType from '@/enum/modules/ai/AiInsightType';
// import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

// enums
import Model from '@/enum/modules/Model'

// types
import type { AiInsight } from '@/types/AI/AiInsight';
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import type { Session } from '@/types/Session/Session'

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight';
import { sessionStore } from '@/stores/session/session'

// common components
// import Textarea from '@/components/atomic-design/atoms/Textarea.vue';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  aiInsights: {
    type: Array as PropType<AiInsight[]>,
    required: true
  },
  oneOnOneUser: {
    type: Object as PropType<OneOnOneUser>
  }
});

const route = useRoute()
// const isEditing = ref(false);
// const isSaving = ref(false);
// const form = ref<Form>(
//   new Form({
//     content: null
//   })
// )
// const originalContent = ref('');


// const aiInsight = computed(() => {
//   if (props.oneOnOneUser?.role === OneOnOneUserRole.Member) {
//     return props.aiInsights.find(i => i.type === AiInsightType.MemberOverview);
//   } else {
//     return props.aiInsights.find(i => i.type === AiInsightType.LeaderOverView);
//   }
// });
// const isChanged = computed(() => form.value.content !== originalContent.value);

// function startEditing() {
//   if (aiInsight.value) {
//     // Make sure to load the data when editing starts
//     form.value.content = aiInsight.value.content;
//     originalContent.value = aiInsight.value.content;
//   }
//   isEditing.value = true;
// }

// function cancelEdit() {
//   form.value.content = originalContent.value; // Revert to original content
//   isEditing.value = false;
// }

// function saveEdit() {
//   if (aiInsight.value) {
//     isSaving.value = true
//     aiInsightStore().patch(aiInsight.value.ai_insight_id, form.value)
//       .then(() => {
//         originalContent.value = form.value.content;

//         setTimeout(() => {
//           isEditing.value = false;
//           isSaving.value = false
//         }, 500);
//       });
//   }
// }


const currentDate = ref(format(new Date(), 'y-LL-dd'))
const prevSession: Ref<Session> = ref({} as Session)
const isFetchingSession = ref(true)
let abortController: AbortController

function fetchSession() {
  isFetchingSession.value = true
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()
  sessionStore()
    .get({
      params: {
        sessionable_id: props.oneOnOne?.one_on_one_id,
        sessionable_type: Model.OneOnOne,
        previous: 'completed',
        not_paginated: true,
        eager_loads: ["coachingLog.aiInsights", "attendances"]
      },
      abort_controller: abortController
    }).then((data) => {
      prevSession.value = data.data[0]

      if (prevSession.value.session_date) {
        currentDate.value = format(new Date(prevSession.value.session_date), 'y-LL-dd')
      }
    })
    .finally(() => {
      isFetchingSession.value = false
    })
}

onMounted(async () => {
  await fetchSession()
})

onActivated(() => {
  fetchSession()
})


</script>
