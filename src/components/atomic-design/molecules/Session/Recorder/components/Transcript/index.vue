<template>
  <div>

    <div class="flex items-center justify-between whitespace-nowrap mb-4 !mt-10">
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
            class="px-2 py-[0.5rem] text-[.7rem] text-gray-800 border border-gray-300 bg-white rounded-md"
            :class="'w-[180px]'">
            <div class="flex justify-between">
              <div class="capitalize">Task Priorities</div>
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
                  <div class="flex items-center text-sm">
                    <input class="border border-gray-400 rounded-sm mr-3" type="checkbox" :checked="isSelected(item)"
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

    <div class="border border-gray-300 rounded p-4">

      <!-- Spinner for loading effect -->
      <div v-if="loading" class="inset-0 flex items-center justify-center bg-white bg-opacity-50">
        <Spinner size="10" />
      </div>

      <div v-if="!loading && noTranscriptsFound">
        <div class="text-2xl" id="unable-to-access-page">
          <div class="text-center mb-1">
            <Fa :icon="['fas', 'message-slash']" class="text-gray-300" />
          </div>
          <div class="text-center">
            <div class="text-semibold text-base">No Transcripts Found</div>
          </div>
        </div>
      </div>


      <PerfectScrollbar ref="scrollbar" :options="{ wheelPropagation: false, suppressScrollX: true }"
        class="max-h-[500px] pr-5" v-if="!loading && filteredTranscriptionItems.length > 0">
        <TranscriptionItem v-for="item in filteredTranscriptionItems" :key="item.id + item.user_id + item.timestamp"
          :transcription="item" :actionableData="actionableData" :actionableType="actionableType"
          :sessionMacro="session.macro_track" :selectedOptions="selectedOptions" class="mt-1 checkIfExist" />
      </PerfectScrollbar>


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
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import type { Huddle } from '@/types/Huddle/Huddle'
import type { Retrospective } from '@/types/Retrospective/Retrospective'
import type { ReportOut } from '@/types/ReportOut/ReportOut'
import type { Session } from '@/types/Session/Session'

// common components
import Input from '@/components/atomic-design/atoms/Input.vue'
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

// relative components
import TranscriptionItem from './components/TranscriptionItem.vue'

type ActionableData = OneOnOne | WinWinReport | Huddle | Retrospective | ReportOut

const props = defineProps({
  actionableData: {
    type: Object as PropType<ActionableData>,
  },
  actionableType: {
    type: String,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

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
  let last_segment: any = null;
  let start_timestamp_in_seconds = 0

  // First, flatten and gather all segments with their associated timestamps
  sessionAttendances.value.forEach((attendance) => {
    attendance.transcription?.forEach((transcription) => {

      if (start_timestamp_in_seconds === 0) {
        start_timestamp_in_seconds = transcription.timestamp / 1000
      }

      transcription.segments.forEach((segment: any) => {
        if (segment.text === '' || segment.text === ' ...' || segment.noSpeechProb > 0.9) return;

        transcriptions.push({
          user_id: attendance.user_id,
          timestamp: (parseInt(transcription.timestamp) / 1000) + parseFloat(segment.end), // Keep timestamp as it is for sorting
          start_timestamp_in_seconds: parseInt(transcription.timestamp) / 1000,
          end_timestamp_in_seconds: (parseInt(transcription.timestamp) / 1000) + transcription.duration,
          recording_duration_in_seconds: transcription.duration,
          originalSegment: segment, // Keep original segment data for later processing
        });
      });
    });
  });

  // Sort the transcriptions by timestamp first
  transcriptions.sort((a, b) => a.timestamp - b.timestamp);

  // Process the sorted segments to adjust start and end times
  const accumulatedTranscriptions: any[] = transcriptions.map((item) => {
    const segment = item.originalSegment;
    let start = segment.start
    let end = segment.end

    if (last_segment) {
      if (last_segment.end_timestamp_in_seconds < item.start_timestamp_in_seconds) {
        var segment_end_timestamp = last_segment.start_timestamp_in_seconds + parseFloat(last_segment.original_segment.end)
        var last_end_gap = last_segment.end_timestamp_in_seconds - segment_end_timestamp
        start = start + last_end_gap + last_segment.end
        end = end + last_end_gap + last_segment.end
        if (item.user_id == 2025) {
          console.log('Kenny if =====', item, last_segment)
          console.log('segment_end_timestamp', segment_end_timestamp)
          console.log('last_end_gap', last_end_gap)
          console.log('last_segment.original_segment.end', last_segment.end)
          console.log('start', start)
          console.log('end', end)
        }
      } else {
        var start_timestamp_gap = item.start_timestamp_in_seconds - last_segment.start_timestamp_in_seconds
        var last_segment_timestamp_gap = last_segment.start - last_segment.original_segment.start
        start = start + last_segment_timestamp_gap + start_timestamp_gap
        end = end + last_segment_timestamp_gap + start_timestamp_gap
        
        if (item.user_id == 2025) {
          console.log('Kenny else =====', item)
        }
      }
    }

    // Create the adjusted segment with updated timestamps
    const adjustedSegment = {
      user_id: item.user_id,
      timestamp: item.timestamp,
      ...segment,
      start: start,
      end: end,
      original_segment: segment,
      start_timestamp_in_seconds: item.start_timestamp_in_seconds,
      end_timestamp_in_seconds: item.end_timestamp_in_seconds,
    };

    last_segment = adjustedSegment

    return adjustedSegment;
  });

  return accumulatedTranscriptions;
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
  if (props.actionableType === Model.Huddle) {
    return huddleMacros.value;
  } else if (props.actionableType === Model.OneOnOne) {
    return oneOnOneMacros.value;
  } else if (props.actionableType === Model.WinWinReport) {
    return winWinReportMacros.value;
  } else if (props.actionableType === Model.Retrospective) {
    return retrospectiveMacros.value;
  } else if (props.actionableType === Model.ReportOut) {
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

// Watch for changes in filteredTranscriptionItems and loading state
watch([filteredTranscriptionItems, loading], updateNoTranscriptsFound, { immediate: true });

onMounted(() => {
  if (props.actionableType === Model.Huddle) {
    selectedOptions.value = [...huddleMacros.value];
  } else if (props.actionableType === Model.OneOnOne) {
    selectedOptions.value = [...oneOnOneMacros.value];
  } else if (props.actionableType === Model.WinWinReport) {
    selectedOptions.value = [...winWinReportMacros.value];
  } else if (props.actionableType === Model.Retrospective) {
    selectedOptions.value = [...retrospectiveMacros.value];
  } else if (props.actionableType === Model.ReportOut) {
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
