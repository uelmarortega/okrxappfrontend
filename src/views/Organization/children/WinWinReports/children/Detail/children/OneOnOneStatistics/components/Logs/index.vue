<template>
  <div v-if="oneOnOne">
    <div class="content">
      <!-- @vue-ignore -->
      <Statistics class="mb-3" :oneOnOne="storedOneOnOne" />
      <!-- @vue-ignore -->
      <Calendar class="mb-3" :oneOnOne="storedOneOnOne" />
    </div>
  </div>
  <div v-else>
    <LoaderPlaceholder />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, onMounted, watchEffect } from 'vue'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { useRoute } from 'vue-router'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';

// relative components
import Statistics from './components/Statistics/index.vue'
import Calendar from './components/Calendar/index.vue'

const route = useRoute()
const emits = defineEmits(['loaded'])
const oneOnOne = ref()

const storedOneOnOne = computed(() =>
  oneOnOneStore().entries.find((i: any) => i.one_on_one_id == route.params.one_on_one_id.toString())
)

function fetchOne() {
  oneOnOneStore().find(route.params.one_on_one_id.toString(), {
    eager_loads: [
      'oneOnOneUsers.user.profile',
      'oneOnOneUsers.user.positions',
    ],
    eager_load_counts: ['completedOneOnOneSessions', 'missedOneOnOneSessions'],
  })
    .then((data: any) => {
      oneOnOne.value = data
    })
}

onMounted(() => fetchOne())

watchEffect(() => {
  if (route.params) {
    fetchOne()
  }
})

</script>