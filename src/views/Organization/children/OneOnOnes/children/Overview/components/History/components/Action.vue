<template>
  <div class="flex items-center justify-end">
    <router-link :to="sessionRedirect" target="_blank"
      class="whitespace-nowrap border px-[0.5rem] py-[0.15rem] rounded text-primary bg-white ml-2 font-medium !text-[12px] dark:bg-black-600 dark:border-gray-600 dark:text-white">
      View
      <Fa class="ml-2" :icon="['fal', 'arrow-right']" />
    </router-link>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';
import { useRoute } from 'vue-router';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'

// enums
// import Model from '@/enum/modules/Model';

const route = useRoute()
const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  },
})

const sessionRedirect = computed(() => {
  return { name: 'one_on_one', params: { one_on_one_id: props.session.sessionable_id }, query: { session_date: props.session.session_date, ...(route.query.trashed && { trashed: route.query.trashed }) } }
})

</script>