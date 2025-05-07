<template>
  <div>
    <div class="flex items-center justify-between whitespace-nowrap mb-4 !mt-5">
      <div class="relative mr-3">
        <div class="relative flex">
          <Input v-model="macroSearch"
            class="text-sm border border-gray-300 rounded-md py-2 px-3 focus:ring focus:ring-blue-300 focus:border-blue-300 pr-7"
            placeholder="Search" :debounce="500" style="width: 280px" />
          <div class="absolute inset-y-0 right-2 flex items-center">
            <Fa :icon="['fal', 'search']" class="text-gray-600" />
          </div>
        </div>
      </div>

      <Dropdown dontCloseOnContentClick align="right" :width="'[180px]'">
        <template #trigger>
          <button type="button"
            class="px-2 py-[0.5rem] text-[.7rem] text-gray-800 border border-gray-300 bg-white rounded-md dark:bg-black-600 dark:border-gray-600 dark:text-white"
            :class="'w-[180px]'">
            <div class="flex justify-between">
              <div class="capitalize">Filter</div>
              <div class="ml-[10px]">
                <Fa :icon="['fal', 'chevron-down']" />
              </div>
            </div>
          </button>
        </template>
        <template #content>
          <div class="pt-2 w-[180px]">
            <div class="mb-2">
              <div v-for="(  item, index  ) in baseStaticFilter  " :key="index">
                <div class="px-3 mt-1" v-tippy="{ content: item.name, placement: 'right' }">
                  <div class="flex items-center text-sm dark:text-white">
                    <input class="border border-gray-400 rounded-sm mr-3 dark:border-gray-600 dark:bg-black-600" type="checkbox" :checked="isSelected(item)"
                      @change="toggleSelection(item)" />
                    {{ item.name }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
      </Dropdown>
    </div>

    <div class="border border-gray-300 rounded p-4 dark:border-gray-600">
      <!-- Spinner for loading effect -->
      <div v-if="loading" class="inset-0 flex items-center justify-center bg-white bg-opacity-50">
        <Spinner color="purple" size="10" />
      </div>

      <div v-if="!loading && noTranscriptsFound">
        <div class="text-2xl" id="unable-to-access-page">
          <div class="text-center mb-1">
            <Fa :icon="['fas', 'message-slash']" class="text-gray-300" />
          </div>
          <div class="text-center">
            <div class="text-semibold text-base dark:text-black-400">No Transcripts Found</div>
          </div>
        </div>
      </div>


      <TranscriptionItem v-for="item in filteredTranscriptionItems" :key="item.id + item.user_id + item.timestamp"
        :transcription="item" :sessionableType="session.sessionable_type" :sessionMacro="session.macro_track"
        :selectedOptions="selectedOptions" class="mt-1 checkIfExist" @start-duration="redirectDuration" />


    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, watch, onMounted, nextTick } from 'vue'
import { Spinner } from 'flowbite-vue'

// stores
import { sessionAttendanceStore } from '@/stores/session/session_attendance'

// enums
import Model from '@/enum/modules/Model'

// types
import type { Session } from '@/types/Session/Session'

// common components
import Input from '@/components/atomic-design/atoms/Input.vue'
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

// relative components
import TranscriptionItem from './components/TranscriptionItem.vue'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

const emits = defineEmits(['startDuration'])
const selectedOptions = ref<any[]>([])
const loading = ref(false)
const macroSearch = ref('')
const huddleMacros = ref([
  {
    value: "huddle.main.top_priorities",
    name: "Task Priorities",
  },
  {
    value: "huddle.main.power_moves",
    name: "Power Moves",
  },
  {
    value: "huddle.main.kpis",
    name: "KPIs",
  },
  {
    value: "huddle.main.okrxs",
    name: "OKRx Scoreboards",
  },
  {
    value: "huddle.main.history",
    name: "Histories",
  },
])

const oneOnOneMacros = ref([
  {
    value: "one_on_one.main",
    name: "Main View",
  },
  {
    value: "one_on_one.check_in",
    name: "Check In",
  },
  {
    value: "one_on_one.agendas",
    name: "Agendas",
  },
  {
    value: "one_on_one.okrxs",
    name: "OKRx Scoreboards",
  },
  {
    value: "one_on_one.task_priorities",
    name: "Task Priorities",
  },
  {
    value: "one_on_one.action_items",
    name: "Action Items",
  },
  {
    value: "one_on_one.retrospective_stats",
    name: "Retrospective Statistics",
  },
  {
    value: "one_on_one.coaching",
    name: "Coaching Log",
  },
  {
    value: "one_on_one.frameworks",
    name: "Frameworks",
  },
  {
    value: "one_on_one.histories",
    name: "Histories",
  },
  {
    value: "one_on_one.teramind",
    name: "Teramind",
  },
])

const winWinReportMacros = ref([
  {
    value: "win_win_report.huddle_statistics",
    name: "Huddle Statistics",
  },
  {
    value: "win_win_report.okrx",
    name: "OKRx Scoreboards",
  },
  {
    value: "win_win_report.tsd_feedback",
    name: "TSD Feedback",
  },
  {
    value: "win_win_report.action_items",
    name: "Action Items",
  },
  {
    value: "win_win_report.designed_future",
    name: "Designed Future",
  },
  {
    value: "win_win_report.retrospective_stats",
    name: "Retrospective Statistics",
  },
  {
    value: "win_win_report.one_on_one_stats",
    name: "1:1 Statistics",
  },
  {
    value: "win_win_report.history",
    name: "History",
  },
  {
    value: "win_win_report.teramind",
    name: "Teramind",
  },
]);

const retrospectiveMacros = ref([
  {
    value: "retrospective.introduction",
    name: "Introduction",
  },
  {
    value: "retrospective.entries",
    name: "Entries",
  },
  {
    value: "retrospective.voting",
    name: "Voting",
  },
  {
    value: "retrospective.action_items",
    name: "Action Items",
  },
]);

const reportOutsMacros = ref([
  {
    value: 'report_outs.wins',
    name: 'Wins',
  },
  {
    value: 'report_outs.okrxs',
    name: 'OKRx Scoreboards',
  },
  {
    value: 'report_outs.kpis',
    name: 'KPIs',
  }
]);

const noTranscriptsFound = ref(false);

const sessionAttendances = computed(() => sessionAttendanceStore().entries.filter(i => i.is_present && i.session_id === props.session.session_id))
const transcriptionItems = computed(() => {
  const transcriptions: any[] = [];

  // First, flatten and gather all segments with their associated timestamps
  sessionAttendances.value.forEach((attendance) => {
    attendance.transcription?.forEach((transcription) => {
      transcription.segments.forEach((segment: any) => {
        if (segment.text === '' || segment.text === ' ...' || segment.noSpeechProb > 0.9 || parseFloat(segment.end) > parseFloat(transcription.duration)) return;

        transcriptions.push({
          user_id: attendance.user_id,
          playback_timestamp: transcription.playback_timestamp == 'undefined' ? 'undefined' : (transcription.playback_timestamp / 1000) + parseFloat(segment.start),
          timestamp: parseFloat(transcription.timestamp) + (parseFloat(segment.start) * 1000),
          recording_duration_in_seconds: transcription.duration,
          ...segment, // Keep original segment data for later processing
        });
      });
    });
  });

  // Sort the transcriptions by timestamp first
  transcriptions.sort((a, b) => a.timestamp - b.timestamp);

  return transcriptions;
});


const filteredTranscriptionItems = computed(() => {
  // If no options are selected, return an empty array
  if (selectedOptions.value.length === 0) {
    return [];
  }

  // Filter transcriptionItems based on selected options
  const filteredItems = transcriptionItems.value.filter(item =>
    item.text.toLowerCase().includes(macroSearch.value.toLowerCase())
  );

  // If no items match the selected options, return an empty array
  if (filteredItems.length === 0) {
    return [];
  }

  // Filter transcriptionItems based on the search input
  if (macroSearch.value) {
    return filteredItems.filter(item =>
      item.text.toLowerCase().includes(macroSearch.value.toLowerCase())
    );
  }

  return filteredItems;
});


const baseStaticFilter = computed(() => {
  if (props.session.sessionable_type === Model.Huddle) {
    return huddleMacros.value;
  } else if (props.session.sessionable_type === Model.OneOnOne) {
    return oneOnOneMacros.value;
  } else if (props.session.sessionable_type === Model.WinWinReport) {
    return winWinReportMacros.value;
  } else if (props.session.sessionable_type === Model.Retrospective) {
    return retrospectiveMacros.value;
  } else if (props.session.sessionable_type === Model.ReportOut) {
    return reportOutsMacros.value;
  }
  return [];
})

const isSelected = (item: any) => {
  return selectedOptions.value.some(selectedItem => selectedItem['value'] === item['value']);
};

const toggleSelection = (item: any) => {
  const key = 'value';
  const index = selectedOptions.value.findIndex(selectedItem => selectedItem[key] === item[key]);

  if (index !== -1) {
    selectedOptions.value.splice(index, 1);
  } else {
    selectedOptions.value.push(item);
  }
};

// Function to update noTranscriptsFound based on the presence of .checkIfExist elements
const updateNoTranscriptsFound = () => {
  nextTick(() => {
    const items = document.querySelectorAll('.checkIfExist');
    noTranscriptsFound.value = !loading.value && filteredTranscriptionItems.value.length === 0 || items.length === 0;
  });
};

function redirectDuration(timestamp: number) {
  emits('startDuration', timestamp)
}



// Watch for changes in filteredTranscriptionItems and loading state
watch([filteredTranscriptionItems, loading], updateNoTranscriptsFound, { immediate: true });

onMounted(() => {
  if (props.session.sessionable_type === Model.Huddle) {
    selectedOptions.value = [...huddleMacros.value];
  } else if (props.session.sessionable_type === Model.OneOnOne) {
    selectedOptions.value = [...oneOnOneMacros.value];
  } else if (props.session.sessionable_type === Model.WinWinReport) {
    selectedOptions.value = [...winWinReportMacros.value];
  } else if (props.session.sessionable_type === Model.Retrospective) {
    selectedOptions.value = [...retrospectiveMacros.value];
  } else if (props.session.sessionable_type === Model.ReportOut) {
    selectedOptions.value = [...reportOutsMacros.value];
  }

  updateNoTranscriptsFound();
});

watch(macroSearch, (newValue) => {
  if (newValue) {
    loading.value = true;
    setTimeout(() => {
      loading.value = false;
    }, 1000);
  } else {
    loading.value = false;
  }
});
</script>


<style scoped>
.append-inner-icon {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  right: 2px;
  width: 32px;
}
</style>
