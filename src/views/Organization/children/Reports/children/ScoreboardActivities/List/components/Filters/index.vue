<template>
  <pre>{{ query }} </pre>
  <div class="filter-holder flex items-center mb-3 filters text-sm h-[75px]">
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Scoreboard Types'" :filterDefault="'All Scoreboard Types'"
        :filterCode="'scoreboard_types'" @checked="filterSelection" staticData />
    </div>
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Team Members'" :filterDefault="'All Team Members'" :filterCode="'members'"
        @checked="filterSelection" isUserStatus />
    </div>
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Huddles'" :filterDefault="'All Huddles'" :filterCode="'huddles'"
        @checked="filterSelection" />
    </div>
  </div>

</template>

<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'

// common components
import FilterHolder from '@/components/atomic-design/molecules/Reporting/FilterHolder.vue'

// stores

const props = defineProps({
  query: {
    type: Object,
    required: true
  }
})

const view = ref('all-time')
const emits = defineEmits(['viewForChart'])


interface QueryKeysMap {
  [key: string]: string;
}

function filterSelection(val: any[], code: string) {
  console.log("log val", val)
  const queryKeysMap: QueryKeysMap = {
    'members': 'user_ids',
    'huddles': 'huddle_ids',
    'scoreboard_types': 'scoreboard_types',
  };

  const queryKey: string | undefined = queryKeysMap[code];

  if (queryKey) {
    const idsOrValues = val.map(item => {
      if (Object.prototype.hasOwnProperty.call(item, 'user_id')) {
        return item.user_id;
      } else {
        return item.department_id ?? item.organization_id ?? item.value;
      }
    });
    props.query[queryKey] = idsOrValues;
  }
}


</script>