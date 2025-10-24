<template>
  <div>
    <div class="spinner-overlay" v-if="oneOnOneStore().isExportPdfDownloaded">
      <Spinner color="purple" size="10" />
      <div>
        <h2 class="text-lg font-medium ml-2 dark:text-white">Exporting...</h2>
      </div>
    </div>
    <div class="p-4 export" v-if="anyFilterTrue" ref="previewContainer">

      <div class="detailed-info text-center mb-5" style="display: none;">
        <h2 class="text-md capitalize font-medium">{{ oneOnOne?.name + ' (' +
          useDateFormatter().formatDate(oneOnOneStore().currentDate, 'LLL do, yyyy') + ')' }}</h2>
        <div>Member: {{ memberProfile?.full_name }}</div>
        <div>Leader: {{ leaderProfile?.full_name }}</div>
      </div>

      <div class="flex flex-col mb-4 macro" v-if="filterExportForm.note">
        <div class="border bg-white dark:border-gray-600 dark:bg-black-600/50">
          <div class="p-4 overflow-auto">
            <h2 class="text-lg font-medium mb-2 dark:text-white">
              Keep Notes
            </h2>
            <Notes :oneOnOne="oneOnOne" :session="session" />
          </div>
        </div>
      </div>
      <div :class="{ 'grid-container grid grid-cols-2 gap-4': !oneOnOneStore().isExportPdfDownloaded }">
        <div class="flex flex-col space-y-4">
          <div class="border bg-white dark:border-gray-600 dark:bg-black-600/50 macro" v-if="filterExportForm.checkIn">
            <div class="p-4 overflow-auto">
              <CheckIn :oneOnOne="oneOnOne" :session="session" isExport />
            </div>
          </div>
          <div class="border bg-white dark:border-gray-600 dark:bg-black-600/50 macro scoreboards"
            v-if="filterExportForm.scoreboard">
            <div class="p-4 overflow-auto">
              <Scoreboard :oneOnOne="oneOnOne" />
            </div>
          </div>
          <!-- <div class="border bg-white dark:border-gray-600 dark:bg-black-600/50 macro action-item" v-if="filterExportForm.actionItem">
            <div class="p-4 overflow-auto">
              <ActionItem :oneOnOne="oneOnOne" :session="session" isExport />
            </div>
          </div> -->
          <div class="border bg-white dark:border-gray-600 dark:bg-black-600/50 macro"
            v-if="filterExportForm.coachingLog">
            <div class="p-4 overflow-auto">
              <CoachingLog :oneOnOne="oneOnOne" :currentDate="currentDate" :session="session" />
            </div>
          </div>
          <div class="border bg-white dark:border-gray-600 dark:bg-black-600/50 macro" v-if="filterExportForm.history">
            <div class="p-4 overflow-auto">
              <History :oneOnOne="oneOnOne" />
            </div>
          </div>
        </div>
        <div class="flex flex-col space-y-4" :class="{ 'pt-4': oneOnOneStore().isExportPdfDownloaded }">
          <div class="border bg-white dark:border-gray-600 dark:bg-black-600/50 macro agenda"
            v-if="filterExportForm.agenda">
            <div class="p-4 overflow-auto">
              <Agenda :oneOnOne="oneOnOne" :session="session" isExport />
            </div>
          </div>
          <div class="border bg-white dark:border-gray-600 dark:bg-black-600/50 macro task-priority"
            v-if="filterExportForm.taskPriority">
            <div class="p-4 overflow-auto">
              <TaskPriority :oneOnOne="oneOnOne" />
            </div>
          </div>
          <div class="border bg-white dark:border-gray-600 dark:bg-black-600/50 macro"
            v-if="filterExportForm.retroStat">
            <div class="p-4 overflow-auto">
              <RetroStat :oneOnOne="oneOnOne" />
            </div>
          </div>

          <div class="border bg-white dark:border-gray-600 dark:bg-black-600/50 macro"
            v-if="filterExportForm.framework">
            <div class="p-4 overflow-auto">
              <Framework :oneOnOne="oneOnOne" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="absolute-center text-center dark:text-black-400">
      <div class="text-gray-400 mb-3 dark:text-black-400">
        <Fa :icon="['fas', 'empty-set']" class="text-[50px]" />
      </div>
      <div>
        <div class="font-medium text-[20px]">No macros selected</div>
        <div class="mb-3 text-[16px]">
          Please select at least one to export.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, watch, onMounted } from 'vue'
// @ts-ignore
import html2pdf from "html2pdf.js";
import { Spinner } from 'flowbite-vue';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'
import type { SessionAttendance } from '@/types/Session/SessionAttendance'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one';
import { userStore } from '@/stores/user';
import { sessionAttendanceStore } from '@/stores/session/session_attendance';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

// relative components
import Notes from '../../components/NotesAndInsights/components/Notes/index.vue'
import CheckIn from '../CheckIn/index.vue'
import Agenda from '../Agendas/index.vue'
import Scoreboard from '../Okrxs/index.vue'
import TaskPriority from '../TaskPriorities/index.vue'
// import ActionItem from '../ActionItems/index.vue'
import RetroStat from '../RetrospectiveStatistics/index.vue'
import CoachingLog from '../Coaching/index.vue'
import Framework from '../Frameworks/children/List/index.vue'
import History from '../Histories/index.vue'


const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
  },
  currentDate: {
    type: String,
    required: true
  },
  filterExportForm: {
    type: Object,
    required: true
  },
})

const busy = ref(false)
const previewContainer: any = ref(null)
const leaderProfile = computed(() =>
  userStore().entries.find((i: any) =>
    i.user_id == sessionAttendanceStore().entries.find((i: SessionAttendance) => i.session_id == props.session?.session_id && i.role == 'leader')?.user_id
  )?.profile)

const memberProfile = computed(() =>
  userStore().entries.find((i: any) =>
    i.user_id == sessionAttendanceStore().entries.find((i: SessionAttendance) => i.session_id == props.session?.session_id && i.role == 'member')?.user_id
  )?.profile)

const anyFilterTrue = computed(() => {
  for (const key in props.filterExportForm) {
    // @ts-ignore
    if (props.filterExportForm[key]) {
      return true;
    }
  }
  return false;
});


function handleDownload() {
  busy.value = true;

  const element = document.querySelector<HTMLElement>('.export');
  const filename = `1-1-session-export_${leaderProfile?.value?.last_name}_&_${memberProfile?.value?.last_name}_${props.session?.session_date ? props.session?.session_date : 'session_unset'}.pdf`

  // Store original classes
  const originalClasses = new Map<HTMLElement, string>();
  const darkModeElements = element?.querySelectorAll<HTMLElement>('[class*="dark:"]');
  darkModeElements?.forEach((el: HTMLElement) => {
    originalClasses.set(el, el.getAttribute('class') || '');
    // Remove dark mode classes
    const currentClass = el.getAttribute('class') || '';
    el.setAttribute('class', currentClass.replace(/dark:[^\s]+/g, ''));
  });

  // Also handle dark mode classes in child elements
  const allElements = element?.querySelectorAll<HTMLElement>('*');
  allElements?.forEach((el: HTMLElement) => {
    const currentClass = el.getAttribute('class') || '';
    if (currentClass.includes('dark:')) {
      originalClasses.set(el, currentClass);
      el.setAttribute('class', currentClass.replace(/dark:[^\s]+/g, ''));
    }
  });

  const options = {
    filename: filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, allowTaint: true },
    jsPDF: { unit: 'pt', format: 'legal', orientation: 'portrait' },
    pagebreak: { after: ".macro" },
    margin: 20,
  };

  // Store original styles
  const originalStyles = {};
  const originalTextAreas = [];
  // @ts-ignore
  const textAreasWithStyles = [];

  const storeOriginalStyles = (elements: any) => {
    elements?.forEach((el: any) => {
      // @ts-ignore
      originalStyles[el] = {
        paddingTop: el.style.paddingTop,
        paddingBottom: el.style.paddingBottom,
        paddingLeft: el.style.paddingLeft,
        paddingRight: el.style.paddingRight,
      };
    });
  };

  const storeOriginalTextAreas = (elements: any) => {
    elements?.forEach((el: any) => {
      originalTextAreas.push(el);
    });
  };

  const storeOriginalStylesAbsolute = (elements: any) => {
    elements?.forEach((el: any) => {
      // @ts-ignore
      originalStyles[el] = {
        top: el.style.top,
        right: el.style.right,
        left: el.style.left,
        bottom: el.style.bottom,
      };
    });
  };

  const restoreOriginalStyles = (elements: any) => {
    elements?.forEach((el: any) => {
      // @ts-ignore
      const originalStyle = originalStyles[el];
      if (originalStyle) {
        Object.assign(el.style, originalStyle);
      }
    });
  };

  // Adjust CSS for input elements
  const inputElements = element?.querySelectorAll('input');
  const selectElements = element?.querySelectorAll('select');
  const spanElements = element?.querySelectorAll('span');
  const buttonElements = element?.querySelectorAll('button');
  const textAreaElements = element?.querySelectorAll('textarea');

  //scoreboards
  const inputScoreboardListElements = element?.querySelectorAll('.scoreboards .list-group input');
  const lineClampElements = element?.querySelectorAll('.line-clamp-2')
  const spanListElements = element?.querySelectorAll('.list-group div span')

  //task prio
  const inputTaskPrioElements = element?.querySelectorAll('.task-priority .bg-white input')
  const labelTaskPrioElements = element?.querySelectorAll('.task-priority .text-thin')

  //agenda
  const checkboxElements = element?.querySelectorAll('.agenda .list-group label input')
  const inputAgendaListElements = element?.querySelectorAll('.agenda .list-group .agenda-input')

  //action-item
  const inputActionListElements = element?.querySelectorAll('.action-item .list-group input')
  const detailedInfoElement = element?.querySelector('.detailed-info') as HTMLElement;

  storeOriginalStyles(inputElements);
  storeOriginalStyles(selectElements);
  storeOriginalStyles(spanElements);
  storeOriginalStyles(buttonElements);
  storeOriginalStyles(inputScoreboardListElements)
  storeOriginalStyles(lineClampElements)
  storeOriginalStyles(spanListElements)

  storeOriginalStyles(inputTaskPrioElements)
  storeOriginalStylesAbsolute(labelTaskPrioElements)
  storeOriginalStylesAbsolute(checkboxElements)
  storeOriginalStyles(inputAgendaListElements)
  storeOriginalStyles(inputActionListElements)

  storeOriginalTextAreas(textAreaElements)

  textAreaElements?.forEach((textarea) => {
    const text = textarea.value;
    const p = document.createElement('p');
    p.textContent = text;

    if (text) {
      p.style.paddingTop = '0';
      p.style.paddingBottom = '1rem';
      p.style.paddingLeft = '0.5rem';
      p.style.paddingRight = '0.5rem';
      p.style.border = '1px solid #d8dbe2';
      p.style.borderRadius = '0.5rem';
    } else {
      p.style.paddingTop = '1rem';
      p.style.paddingBottom = '1rem';
      p.style.border = '1px solid #d8dbe2';
      p.style.borderRadius = '0.5rem';
    }
    textAreasWithStyles.push({ textarea, p });
    textarea.parentNode?.replaceChild(p, textarea);
  });

  inputElements?.forEach(input => {
    input.style.paddingTop = '0';
    input.style.paddingBottom = '0';
    input.style.paddingLeft = '2px';
    input.style.paddingRight = '2px'
  });

  selectElements?.forEach(select => {
    select.style.paddingTop = '0';
    select.style.paddingLeft = '25px';
    select.style.paddingRight = '2px'
  })

  spanElements?.forEach(span => {
    span.style.paddingTop = '0';
    span.style.paddingLeft = '2px';
    span.style.paddingRight = '2px'
  })

  buttonElements?.forEach(btn => {
    btn.style.paddingTop = '0px';
    btn.style.paddingLeft = '2px';
    btn.style.paddingRight = '2px'
  })

  inputScoreboardListElements?.forEach(list => {
    // @ts-ignore
    list.style.paddingTop = '0';
    // @ts-ignore
    list.style.paddingLeft = '2rem';
    // @ts-ignore
    list.style.paddingRight = '0.25rem'
    // @ts-ignore
    list.style.paddingBottom = '0.25rem'
  })

  inputAgendaListElements?.forEach(list => {
    // @ts-ignore
    list.style.paddingTop = '0';
    // @ts-ignore
    list.style.paddingLeft = '2rem';
    // @ts-ignore
    list.style.paddingRight = '0.25rem'
    // @ts-ignore
    list.style.paddingBottom = '0.25rem'
  })

  inputActionListElements?.forEach(list => {
    // @ts-ignore
    list.style.paddingTop = '0';
    // @ts-ignore
    list.style.paddingLeft = '0.25rem';
    // @ts-ignore
    list.style.paddingRight = '0.25rem'
    // @ts-ignore
    list.style.paddingBottom = '0.25rem'
  })

  inputTaskPrioElements?.forEach(list => {
    // @ts-ignore
    list.style.paddingTop = '0';
    // @ts-ignore
    list.style.paddingLeft = '140px';
    // @ts-ignore
    list.style.paddingRight = '0.5rem'
    // @ts-ignore
    list.style.paddingBottom = '0.5rem'
  })

  spanListElements?.forEach(list => {
    // @ts-ignore
    list.style.paddingBottom = '0.75rem'
  })

  lineClampElements?.forEach(list => {
    // @ts-ignore
    list.style.paddingBottom = '2rem'
  })

  labelTaskPrioElements?.forEach(list => {
    // @ts-ignore
    list.style.top = '0px';
  })

  checkboxElements?.forEach(list => {
    // @ts-ignore
    list.style.left = '0px';
  })
  detailedInfoElement.style.display = 'block';

  html2pdf().from(element).set(options).save().then(() => {
    setTimeout(() => {
      busy.value = false
      oneOnOneStore().isExportPdfDownloaded = false

      // Restore original classes
      originalClasses.forEach((originalClass, el) => {
        el.setAttribute('class', originalClass);
      });

      restoreOriginalStyles(inputElements);
      restoreOriginalStyles(selectElements);
      restoreOriginalStyles(spanElements);
      restoreOriginalStyles(buttonElements);
      restoreOriginalStyles(inputScoreboardListElements);
      restoreOriginalStyles(lineClampElements);
      restoreOriginalStyles(spanListElements);
      restoreOriginalStyles(inputTaskPrioElements);
      restoreOriginalStyles(labelTaskPrioElements)
      restoreOriginalStyles(inputAgendaListElements);
      restoreOriginalStyles(inputActionListElements);
      detailedInfoElement.style.display = 'none';

      // @ts-ignore
      textAreasWithStyles.forEach(({ textarea, p }) => {
        p.parentNode.replaceChild(textarea, p);
      });
    }, 500)
  });
}

watch(() => oneOnOneStore().isExportPdfDownloaded, (val) => {
  if (val) {
    handleDownload()
  }
}, { immediate: true })

onMounted(() => {
  oneOnOneStore().isExportPdfExpanded = true
})
</script>


<style lang="scss" scoped>
.spinner-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  background-color: rgba(255, 255, 255, 0.878);
}

.dark .spinner-overlay {
  background-color: #374151 !important;
  opacity: 0.9 !important;
}
</style>