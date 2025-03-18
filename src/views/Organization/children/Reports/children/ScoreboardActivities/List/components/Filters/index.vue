<template>
  <div class="filter-holder flex items-center mb-3 filters text-sm h-[75px]">
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Scoreboard Types'" :filterDefault="'Individual Scoreboard'"
        :filterCode="'scoreboard_types'" @checked="filterSelection" @scoreboardTypes="filterScoreboardTypes"
        staticData />
    </div>
    <div class="filter mr-3" v-if="query.okrxable_type == 'user'">
      <FilterHolder :filterHeader="'Team Members'" :filterDefault="'All Team Members'" :filterCode="'members'"
        @checked="filterSelection" isUserStatus />
    </div>
    <div class="filter mr-3" v-if="query.okrxable_type == 'huddle'">
      <FilterHolder :filterHeader="'Huddles'" :filterDefault="'All Huddles'" :filterCode="'huddles'"
        @checked="filterSelection" />
    </div>
    <div class="filter mr-3">
      <FilterHolder :filterHeader="'Scoreboard Levels'" :filterDefault="'All Levels'" :filterCode="'scoreboard_levels'"
        @checked="filterSelection" @scoreboardLevels="filterScoreboardLevels" staticData />
    </div>
  </div>

</template>

<script setup lang="ts">
// common components
import FilterHolder from '@/components/atomic-design/molecules/Reporting/FilterHolder.vue'

const props = defineProps({
  query: {
    type: Object,
    required: true
  }
})

const emits = defineEmits(['viewForChart', 'viewForScoreboardTypes', 'viewForScoreboardLevels'])

interface QueryKeysMap {
  [key: string]: string;
}

function filterSelection(val: any[], code: string) {
  const queryKeysMap: QueryKeysMap = {
    'members': 'okrxable_ids',
    'huddles': 'okrxable_ids',
    'scoreboard_types': 'scoreboard_types',
    'scoreboard_levels': 'type'
  };

  const queryKey: string | undefined = queryKeysMap[code];

  if (queryKey) {
    const idsOrValues = val.map(item => {
      if (Object.prototype.hasOwnProperty.call(item, 'user_id')) {
        return item.user_id;
      } else {
        return item.huddle_id ?? item.value;
      }
    });
    props.query[queryKey] = idsOrValues;
  }
}

function filterScoreboardTypes(value: any) {
  emits("viewForScoreboardTypes", value)
}

function filterScoreboardLevels(value: any) {
  emits("viewForScoreboardLevels", value)
}

</script>