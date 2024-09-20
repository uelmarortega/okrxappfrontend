<template>
  <div v-if="!form.busy" @click="add" class="text-md text-primary font-semibold cursor-pointer py-3">
    <Fa :icon="['fas', 'plus']" class="mr-1 !text-primary" /> Add More
  </div>
  <div v-else class="flex py-3">
    <Spinner class="mr-2" /> Adding...
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { nextTick, ref, type PropType } from 'vue';

// types
import type { Session } from '@/types/Session/Session';
import useRandomStringGenerator from '@/composables/utils/useRandomStringGenerator';
import { sessionStore } from '@/stores/session/session';
import { Spinner } from 'flowbite-vue';

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  topChallenges: {
    type: Array,
    default: () => ([])
  },
})

const form = ref(new Form({
  meta: {
    top_challenges: []
  }
}))

// functions
function add() {
  const id = useRandomStringGenerator().createRandomString()
  form.value.meta = {
    ...props.session.meta,
    top_challenges: [
      ...props.topChallenges,
      {
        id,
        top_challenge: null,
        option_opportunity: null
      }
    ]
  }

  sessionStore().patch(props.session.session_id, form.value)
    .then(() => {
      nextTick(() => {
        console.log(document.querySelector(`.${id}`))
        // @ts-ignore
        document.querySelector(`.${id}`)?.focus()
      })
    })
}
</script>