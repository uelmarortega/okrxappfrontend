<template>
  <div class="text-lg flex items-center">
    <div>
      <button @click="previous" class="px-2 py-1 active:ring-2 focus:ring-2 rounded mr-3 dark:text-white">
        <Fa :icon="['fal', 'arrow-left']" />
      </button>
    </div>
    <div class="min-w-[250px] flex">
      <DatePicker class="mx-auto" :one-on-one="oneOnOne" @loadingSession="$emit('loadingSession')"
        @loaded-session="$emit('loadedSession')" />
    </div>
    <div>
      <button @click="next" class="px-2 py-1 active:ring-2 focus:ring-2 rounded ml-3 dark:text-white">
        <Fa :icon="['fal', 'arrow-right']" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'
import { addDays, subDays, format } from 'date-fns'
import { useRouter } from 'vue-router'
// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'

// relative components
import DatePicker from './components/DatePicker.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  }
})

const router = useRouter()

// methods
function next() {
  oneOnOneStore().setCurrentDate(addDays(oneOnOneStore().currentDate, 1))

  setSessionDateUrl()
}
function previous() {
  oneOnOneStore().setCurrentDate(subDays(oneOnOneStore().currentDate, 1))

  setSessionDateUrl()
}

function setSessionDateUrl() {
  setTimeout(() => {
    //making sure we redirect to previous records using session dates like 1:1 history redirection
    const currentDate = oneOnOneStore().currentDate;
    const newParams = { one_on_one_id: props.oneOnOne.one_on_one_id };
    const newQuery = { session_date: format(currentDate, "yyyy-MM-dd") };

    router.push({ params: { ...router.currentRoute.value.params, ...newParams }, query: { ...router.currentRoute.value.query, ...newQuery } });
  }, 500);
}
</script>
