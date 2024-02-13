<template>
  <div class="mt-3">
    <!-- @vue-ignore -->
    <Session :session="session" v-for="session in computedOneOnOneSessions" :key="session" />
    <div v-if="currentPage < lastPage" class="text-center">
      <button v-if="!busy" class="text-muted text-gray-500 underline" @click="loadMore()">{{ leftToLoad }}
        more</button>
    </div>
    <LoaderPlaceholder v-if="busy" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, watch } from 'vue'
import { parseISO } from 'date-fns';


// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import { sessionStore } from '@/stores/session/session';

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';

// relative components
import Session from './components/Session/index.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

// state
const busy = ref(false)
const currentDate = ref(new Date())
const meta = ref({})
const oneOnOneSessions = ref([])

// computed


// const computedOneOnOneSessions = computed(() => sessionStore().entries.filter(i =>
//   i.status != 'pending' && i.status != 'missed'
//   && i.sessionable_id == props.oneOnOne.one_on_one_id
//   && i.sessionable_type == 'one_on_one'
// ).sort((a, b) => parseISO(b.session_date).getTime() - parseISO(a.session_date).getTime()))


const computedOneOnOneSessions = computed(() => {
  // @ts-ignore
  return oneOnOneSessions.value.filter(i => i.status != 'pending' && i.status != 'missed').sort((a: any, b: any) => {
    return parseISO(b.session_date).getTime() - parseISO(a.session_date).getTime()
  })
})

// methods
function fetch(page = 1) {
  busy.value = true
  sessionStore().get({
    params: {
      page: page,
      sessionable_id: props.oneOnOne.one_on_one_id,
      sessionable_type: 'one_on_one',
      eager_loads: ['attendances.user.profile', 'timers'],
      order_by: 'session_date',
      order_direction: 'desc',
    }
  }).then((data => {
    busy.value = false
    meta.value = data.meta
    // @ts-ignore
    oneOnOneSessions.value = [
      ...oneOnOneSessions.value,
      ...data.data
    ]
  }))
}

//@ts-ignore
const currentPage = computed(() => meta.value?.current_page)
//@ts-ignore
const lastPage = computed(() => meta.value?.last_page)
//@ts-ignore
const leftToLoad = computed(() => meta.value.total - meta.value?.to)

function loadMore() {
  fetch(currentPage.value + 1)
}

watch(() => currentDate.value, () => {
  fetch()
}, { immediate: true })

</script>
