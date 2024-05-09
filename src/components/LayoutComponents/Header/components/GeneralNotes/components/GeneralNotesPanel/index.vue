<template>
  <Teleport to="body">
    <div :class="{ 'absolute z-[2000] top-0 right-0 h-full w-full bg-neutral-500/50 shadow-xl ': onClick }">
      <div class="absolute z-50 top-0 right-0 h-full w-[400px] bg-white" ref="notificationPanel"
        :class="[{ 'dismiss': !onClick }, { 'selected': onClick }]" :style="{ opacity: mounted ? '1' : '0' }">
        <div class="p-4 border-b-2">
          <span class="font-bold">Keep Notes</span>
          <Fa :icon="['fal', 'times']" class="text-gray-600 cursor-pointer float-right hover:text-gray-800 "
            @click="onClick = false" />
        </div>
        <div>
          <NotableTypeToggle :filter="filter" />
        </div>
        <div>
          <PrivacyOptions @update-privacy="handlePrivacyUpdate"/>
        </div>
        <div>
          <Search :query="query" @searching="fetch"/>
        </div>

        <div ref="scrollbar" class=" overflow-y-auto max-h-[75.5%] py-3">
          <div v-if="isChecked">
            <div v-if="hasKeepNotes">
              <div v-for="note in noteList" :key="note.note_id">
                <HuddleNotes :note="note" v-if="note.noteable_type === 'huddle'" @generalNotesClose="onClick=false" />
                <OneOnOneNotes :note="note" v-if="note.session && note.session.sessionable_type === 'one_on_one'" />
                <WinWinNotes :note="note"  v-if="note.noteable_type === 'win_win_report'"/>
              </div>
            </div>
            <div class="p-4" v-else >
              <span class="text-gray-600 text-[14px]">No Notes</span>
            </div>
          </div>
          <div v-else>
            <LoaderPlaceholder class="p-5" />
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
<script setup lang="ts">
//npm
import { ref, onMounted,computed,watch } from 'vue';
import { useInfiniteScroll, onClickOutside } from '@vueuse/core'
//atom component
import LoaderPlaceholder from '@/components/LayoutComponents/Header/components/GeneralNotes/components/LoaderPlaceHolder.vue';
//related components
import PrivacyOptions from '@/components/LayoutComponents/Header/components/GeneralNotes/components/GeneralNotesPanel/components/PrivacyOptions.vue'
import NotableTypeToggle from '@/components/LayoutComponents/Header/components/GeneralNotes/components/GeneralNotesPanel/components/NoteableTypeToggle.vue'
import Search from '@/components/LayoutComponents/Header/components/GeneralNotes/components/GeneralNotesPanel/components/Search.vue'
import HuddleNotes from '@/components/LayoutComponents/Header/components/GeneralNotes/components/GeneralNotesPanel/components/HuddleNotes.vue'
import OneOnOneNotes from '@/components/LayoutComponents/Header/components/GeneralNotes/components/GeneralNotesPanel/components/OneOnOneNotes.vue'
import WinWinNotes from '@/components/LayoutComponents/Header/components/GeneralNotes/components/GeneralNotesPanel/components/WinWinNotes.vue'
//store
import { noteStore } from '@/stores/note/note';
import { authStore } from '@/stores/auth'

const scrollbar = ref<HTMLElement | null>(null)
const notificationPanel = ref(null)
const isLoaded = ref(false)
const isChecked = ref(false)
const onClick = ref(false)
const mounted = ref(false)
const dataCount = ref(0)
const noteList = ref<any>([])
const meta: any = ref({})

const hasKeepNotes = computed(() => {
  return noteStore().entries.length > 0
})

const authUserId = computed(() => {
  return authStore()?.user?.user_id
})


const filter = ref({
  showHuddles: true,
  showOneOnOnes: true,
  showWinWinReports: true,
})


useInfiniteScroll(
  scrollbar,
  () => {
    if (isLoaded.value) {
      if (dataCount.value == 15 || dataCount.value == 0) {
        if (isLoaded.value && (meta.value.current_page && meta.value.current_page < meta.value.last_page)) {
           fetch(meta.value.current_page + 1)
        }
      }
    }
  },
  { distance: 10 }
)


const query = ref<any>({
    search:'',
    created_by: authUserId.value,
    eager_loads: ['noteable'],
})

function fetch(page?:any) {
    isLoaded.value = false
    noteStore().get({params: {
        ...query.value,
        page
      }})?.then((data: any) => {
        if(!meta.value.current_page){
            meta.value = data.meta
        }else{
            meta.value.current_page++
        }
     
        if(query.value.search !== '' || query.value.privacy) {
          noteList.value = data.data
        } else {
          noteList.value = [...noteList.value, ...data.data]
        }
        dataCount.value = data.data.length
      setTimeout(() => {
        isLoaded.value = true
      }, 1000);
    }).finally(() => isChecked.value = true)
  }

const handlePrivacyUpdate = (privacy: string) => {
  if (privacy === 'private' ||privacy === 'shared') {

    query.value.privacy = privacy
  } else {
    query.value= {
      search:'',
      created_by: authUserId.value,
      eager_loads: ['noteable'],
    }
  }
  fetch()
}



onClickOutside(notificationPanel, () => {
  onClick.value = false
})


function generalNotesShow() {
    if (dataCount.value == 15 || dataCount.value == 0) {
    fetch()
  }
  isChecked.value = true
  onClick.value = !onClick.value
}


defineExpose({
  generalNotesShow
})



onMounted(async () => {
  setTimeout(() => {
    mounted.value = true
  }, 1000);
})

watch(() => filter.value, (value) => {
  noteList.value = noteStore().entries.filter((note: any) => {
    let match = note
    if(!value.showHuddles ){
       match = match && note.noteable_type !== 'huddle'
    }
    if(!value.showOneOnOnes){
      match = match  &&  note.noteable_type !== 'session'
    }
    if(!value.showWinWinReports){
      match = match  && note.noteable_type !== 'win_win_report'
    }
    return match 
  
  })
}, { deep: true })


</script>
<style lang="scss" scoped>
.loading-indicator {
  position: absolute;
  backdrop-filter: blur(3px);
  width: 100%;
  height: 100%;
  top: 0px;
  left: 0px;
  background-color: hsla(0, 0%, 100%, 0.3);

  .spinner {
    position: absolute;
    width: 300px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
}

::-webkit-scrollbar {
  width: 7px;
  /* Width of the entire scrollbar */
}

::-webkit-scrollbar-track {
  background: transparent;
  /* Color of the tracking area */
}

::-webkit-scrollbar-track:hover {
  background: #f1f1f1;
  /* Color of the tracking area */
}


::-webkit-scrollbar-thumb {
  background-color: #c4c4c4;
  /* Color of the scroll thumb */
  border-radius: 5px;
  /* Rounded corners of the thumb */
}

::-webkit-scrollbar-thumb:hover {
  background-color: #908f8f;
  /* Color of the thumb on hover */

}

.selected {
  animation: slide-in 0.3s forwards;
  -webkit-animation: slide-in 0.3s forwards;
}

.dismiss {
  animation: slide-out 0.3s forwards;
  -webkit-animation: slide-out 0.3s forwards;
}

@keyframes slide-in {
  0% {
    -webkit-transform: translateX(100%);
  }

  100% {
    -webkit-transform: translateX(0%);
  }
}

@-webkit-keyframes slide-in {
  0% {
    transform: translateX(100%);
  }

  100% {
    transform: translateX(0%);
  }
}

@keyframes slide-out {
  0% {
    transform: translateX(0%);
  }

  100% {
    transform: translateX(100%);
  }
}

@-webkit-keyframes slide-out {
  0% {
    -webkit-transform: translateX(0%);
  }

  100% {
    -webkit-transform: translateX(100%);
  }
}
</style>
