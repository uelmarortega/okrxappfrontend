<template>
  <div>
    <div>
      <Fa v-if="area == 'growth'" :icon="['fas', 'seedling']" class="text-green-600" />
      <Fa v-else-if="area == 'communication'" :icon="['fad', 'comments']" class="text-green-600" />
      <Fa v-else-if="area == 'work'" :icon="['fas', 'briefcase']" class="text-green-600" />
      <Fa v-else-if="area == 'motivation'" :icon="['fas', 'fa-heart-circle-check']" class="text-green-600" />
      <span class="ml-2 capitalize">{{ focusArea.area }}</span>
    </div>

    <ol class="list-disc pl-10">
      <li class="mb-3"> <span class="font-bold">Insight:</span> {{ focusAreaInsight }} </li>
      <li>
        <div class="font-bold"> AI-Suggested Questions </div>
        <ol class="list-disc pl-10">
          <li v-for="(discussion, index) in focusAreaDiscussionSuggestions" :key="index">
            {{ discussion }}
          </li>
        </ol>
      </li>
    </ol>
  </div>
</template>
<script lang="ts" setup>
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import { computed, type PropType } from 'vue';

const props = defineProps({
  focusArea: {
    type: Object as PropType<FocusArea>,
    required: true
  },
  oneOnOneUser: {
    type: Object as PropType<OneOnOneUser>,
  },
})

interface FocusArea {
  area: string
  advice: string
  team_member_insight: string
  leader_insight: string
  team_member_discussion_suggestions: string[]
  leader_discussion_suggestions: string[]
}

// computed
// lowercase prop
const area = computed(() => props.focusArea?.area.toLowerCase())
const focusAreaInsight = computed(() => {
  if (props.oneOnOneUser?.role == OneOnOneUserRole.Member) {
    return props.focusArea.team_member_insight
  } else {
    return props.focusArea.leader_insight
  }
})
const focusAreaDiscussionSuggestions = computed(() => {
  if (props.oneOnOneUser?.role == OneOnOneUserRole.Member) {
    return props.focusArea.team_member_discussion_suggestions
  } else {
    return props.focusArea.leader_discussion_suggestions
  }
})
</script>