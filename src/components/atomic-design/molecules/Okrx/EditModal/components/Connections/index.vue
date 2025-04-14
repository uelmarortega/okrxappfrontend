<template>
  <div ref="el" class="connections-canvas absolute w-full h-full overflow-hidden bg-light dark:bg-black-700 rounded-b bg-[url('@/assets/images/angle.png')]" v-if="okrx">
    <div class="node-container draggable zoomable ">
      <AddRecepient v-if="addingRecipient" ref="add-recipient" :okrx="addingRecipient" />
      <Node isStartingPoint v-else :okrx="startPoint"/>
    </div>
    <div v-if="contributingScoreboardStore().busy" class="absolute"
      style="position:absolute; left: 0px; top: 0px; width: 100%; height: 100%; cursor: progress;"></div>
  </div>
</template>
<script setup>
//npm
import { ref, nextTick, onBeforeMount, onMounted, onBeforeUnmount, computed } from 'vue';
import jQuery from 'jquery';

//related components
import Node from './components/Node/index.vue'
import AddRecepient from './components/AddRecepient/index.vue'
// lib
import UnickZoom from '@/lib/UnickZoom.js'
//store
import { contributingScoreboardStore } from '@/stores/okrx/contributing_scoreboard';
import { userStore } from '@/stores/user'
import { huddleStore } from '@/stores/huddle/huddle'

// relative components
import Model from '@/enum/modules/Model';

const props = defineProps({
  okrx: {
    type: Object,
    required: true
  },
})

const unickZoom = ref()
const el = ref()

const recipient = ref(null)

const startPoint = computed(() => {
  return contributingScoreboardStore().canvas_starting_point || recipient.value || props.okrx
})

const addingRecipient = computed(() => {
  return contributingScoreboardStore().adding_recipient
})

function fetchscoreboardContributors() {
  var okrx_ids = [props.okrx.okrx_id]
  props.okrx['expanded'] = true

  if (props.okrx.recipient_id) {
    okrx_ids.push(props.okrx.recipient_id)
  }

  contributingScoreboardStore().busy = true

  contributingScoreboardStore().fetchHierarchy({
    eager_load: ['okrxWaypoints', 'okrxEntries'],
    with_counts: ['contributors', 'recipient'],
    okrx_ids,
    include_parents: true
  }).then((data) => {
    recipient.value = data.find((i) => i.okrx_id === props.okrx.recipient_id)
    contributingScoreboardStore().canvas_starting_point = startPoint.value
    contributingScoreboardStore().canvas_starting_point['expanded'] = true
    contributingScoreboardStore().selected_scoreboard = data.find((i) => i.okrx_id === props.okrx.okrx_id)
    switch (startPoint.value.okrxable_type) {
      case Model.Huddle:
      case 'huddle-kpi':
        huddleStore().find(startPoint.value.okrxable_id, {
          eager_loads: ['huddleUsers.user.profile'],
        }, undefined, true)
        break
      case Model.User:
      case 'user-kpi':
        userStore().find(startPoint.value.okrxable_id, {
          eager_loads: ['profile'],
        }, undefined, true)
        break
    }

    if (data.length > 1) {
      nextTick(() => {
        unickZoom.value.positionNode(`#scoreboard-node-${props.okrx.okrx_id}`, 100, 200, false, true)
      })
    } else {
      unickZoom.value.toCenter(`#scoreboard-node-${props.okrx.okrx_id}`, false, 200)
    }

    contributingScoreboardStore().busy = false
  })
}

onBeforeMount(() => {
  contributingScoreboardStore().adding_contributor = null
  contributingScoreboardStore().adding_recipient = null
  contributingScoreboardStore().canvas_starting_point = null
})

onMounted(async () => {
  unickZoom.value = new UnickZoom(jQuery(el.value))
  contributingScoreboardStore().unick_zoom = unickZoom.value
  unickZoom.value.highlightClass = 'highlight-connection'

  unickZoom.value.initialize()

  fetchscoreboardContributors()

  jQuery(el.value).css({
    'background': "url(''../../src/assets/images/angle.png')",
    'background-image': "url(''../../src/assets/images/angle.png')",
  })
})

onBeforeUnmount(() => {
  unickZoom.value.unbind()
})

</script>
<style lang="css" scoped>
.connections-canvas {
  background-repeat: repeat;
}
</style>