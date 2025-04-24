
<template>
  <div class="p-4">
    <div class="mb-3 flex">
      <div class="mb-2">
        <div class="dark:text-white">Publish</div>
        <div class="text-sm text-gray-500 dark:text-black-400"> Publish or unpublish this video in HUD Reels. </div>
      </div>
      <div class="ml-auto">
        <Toggle @change="handleChange" v-model="isPublished" />
      </div>
    </div>

    <div class="mb-3">
      <div class="mb-2">
        <div class="dark:text-white">Schedule</div>
        <div class="text-sm text-gray-500 dark:text-black-400">Select a date to publish your video.</div>
      </div>
      <div class="flex gap-4">
        <Radio v-model="form.schedule" label="Immediately" :value="ReelSchedule.Immediate" class="!w-auto dark:!text-black-400" />
        <Radio v-model="form.schedule" label="Specific Date" :value="ReelSchedule.SpecificDate" class="!w-auto dark:!text-black-400" />
      </div>
      <div v-if="form.schedule === ReelSchedule.SpecificDate">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <DatePicker id="scheduled_at_date" :form="form" field="scheduled_at_date" :min-date="new Date()" :format="'MM/dd/yyyy'" :placeholder="'mm/dd/yyyy'" isFormInput/>
          </div>
          <div>
            <FormInput :form="form" field="scheduled_at_time" type="time" />
          </div>
        </div>
        <div v-if="form.errors.has('scheduled_at')" class="text-sm text-danger">
          {{ form.errors.get('scheduled_at') }}
        </div>
        <div class="text-sm text-gray-500 mt-3">
          The auto broadcast for scheduled Reels has an interval of 15 minutes.
          <Fa :icon="['fas', 'question-circle']" class="dark:text-white"
            v-tippy="'So if you scheduled a Reel to be broadcasted at 7:01 am to 7:14 am , it will be broadcasted at 7:15 am.'" />
          <br />
          With that in mind, if the user refreshes the HUD Reels before the 15 minute interval, the Reel will be visible
          on his/her end. Only the broadcast time has a 15 minute interval.
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, ref, onMounted } from 'vue';
import { Toggle, Radio } from 'flowbite-vue'

// types
import type { Reel } from '@/types/Reel/Reel';

// common components
import FormInput from '@/components/atomic-design/molecules/FormInput.vue';
import ReelSchedule from '@/enum/modules/Reel/ReelSchedule';
import { format } from 'date-fns';
import { timerStore } from '@/stores/timer';
import ReelStatus from '@/enum/modules/Reel/ReelStatus';
import DatePicker from '@/components/atomic-design/molecules/DatePicker.vue'

const props = defineProps({
  reel: {
    type: Object as PropType<Reel>,
    required: true
  },
  form: {
    type: Form,
    required: true
  },
})

// state
const isPublished = ref(false)

// computed
const minDate = computed(() => format(timerStore().date, 'yyyy-MM-dd'))

// methods
function handleChange() {
  props.form.status = isPublished.value ? ReelStatus.Published : ReelStatus.Draft
  console.log(props.form.status)
}

onMounted(() => {
  isPublished.value = props.form.status === ReelStatus.Published
})
</script>
