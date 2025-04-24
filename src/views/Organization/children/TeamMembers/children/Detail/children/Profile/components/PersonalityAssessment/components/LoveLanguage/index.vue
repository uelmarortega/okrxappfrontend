<template>
  <div class="w-[50%]">
    <div class="w-[300px]">
      <p class="text-gray-600 mb-1 dark:text-black-400">Love Languages</p>
      <Dropdown dontCloseOnContentClick align="right" width="[300px]">
        <template #trigger>
          <div v-if="hasLoveLanguage && (form.primary || form.secondary)" class="flex py-1">
            <div class="cursor-pointer">
              <!-- @vue-ignore -->
              <img
                :id="1"
                class="rounded-full border mr-2 dark:border-gray-600"
                :src="primaryImage"
                v-tippy="'Primary'"
              />
            </div>
            <div class="cursor-pointer">
              <!-- @vue-ignore -->
              <img
                :id="2"
                class="rounded-full border dark:border-gray-600"
                :src="secondaryImage"
                v-tippy="'Secondary'"
              />
            </div>
          </div>
          <div
            v-else
            class="flex rounded-full border w-6 h-6 items-center justify-center border-dashed border-gray-500 cursor-pointer"
          >
            <Fa :icon="['fal', 'plus']" class="text-gray-500" />
          </div>
        </template>
        <template #content>
          <div class="pt-2">
            <p class="px-2 text-gray-600 mb-1 text-[14px] dark:text-white">
              Add scores to determine primary and secondary
            </p>
            <div class="text-sm w-full hover:bg-gray-300 dark:hover:bg-gray-700">
              <div class="flex px-6 py-2 w-full">
                <ActsOfService :loveLanguage="loveLanguage" @updateScore="updatePrimarySecondary" />
              </div>
            </div>
            <div class="text-sm w-full flex flex-row hover:bg-gray-300 dark:hover:bg-gray-700">
              <div class="flex px-6 py-2 w-full">
                <PhysicalTouch :loveLanguage="loveLanguage" @updateScore="updatePrimarySecondary" />
              </div>
            </div>
            <div class="text-sm w-full flex flex-row hover:bg-gray-300 dark:hover:bg-gray-700">
              <div class="flex px-6 py-2 w-full">
                <QualityTime :loveLanguage="loveLanguage" @updateScore="updatePrimarySecondary" />
              </div>
            </div>
            <div class="text-sm w-full flex flex-row hover:bg-gray-300 dark:hover:bg-gray-700">
              <div class="flex px-6 py-2 w-full">
                <ReceivingGifts
                  :loveLanguage="loveLanguage"
                  @updateScore="updatePrimarySecondary"
                />
              </div>
            </div>
            <div class="text-sm w-full flex flex-row hover:bg-gray-300 dark:hover:bg-gray-700">
              <div class="flex px-6 py-2 w-full">
                <WordsOfAffirmation
                  :loveLanguage="loveLanguage"
                  @updateScore="updatePrimarySecondary"
                />
              </div>
            </div>
          </div>
        </template>
      </Dropdown>
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType, computed, onMounted, ref } from 'vue'
// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

//related
import ActsOfService from './components/ActsOfService.vue'
import PhysicalTouch from './components/PhysicalTouch.vue'
import QualityTime from './components/QualityTime.vue'
import ReceivingGifts from './components/ReceivingGifts.vue'
import WordsOfAffirmation from './components/WordsOfAffirmation.vue'

//type
import type { LoveLanguage } from '@/types/Profile/LoveLanguage'

//store
import { loveLanguageStore } from '@/stores/love_language'

const props = defineProps({
  loveLanguage: {
    type: Object as PropType<LoveLanguage>,
    default: null
  },
  userId: {
    type: Number,
    default: null
  }
})

const hasLoveLanguage = computed(() => {
  return props.loveLanguage ? true : false
})

const form = ref<Form>(
  new Form({
    primary: null,
    secondary: null
  })
)

const scores = ref([
  {
    name: 'acts_of_service',
    condition: 'acts_of_service_score',
    value: null
  },
  {
    name: 'physical_touch',
    condition: 'physical_touch_score',
    value: null
  },
  {
    name: 'quality_time',
    condition: 'quality_time_score',
    value: null
  },
  {
    name: 'receiving_gifts',
    condition: 'receiving_gifts_score',
    value: null
  },
  {
    name: 'words_of_affirmation',
    condition: 'words_of_affirmation_score',
    value: null
  }
])


const primaryImage = computed(() => {
  if (form.value.primary) {
   return  `/images/love_languages/${form.value.primary}.svg`
  } else {
    return ''
  }
})

const secondaryImage = computed(() => {
  if (form.value.secondary) {
   return  `/images/love_languages/${form.value.secondary}.svg`
  } else {
    return ''
  }
})

function fillScore() {
  scores.value = scores.value.map((score:any) => {
    // @ts-ignore
    score.value = props.loveLanguage[score.condition];
    return score;
  }).sort((a, b) => b.value - a.value);
}

function updatePrimarySecondary(value: any) {
  scores.value.find((i) => {
    if (i.name === value.name) {
      i.value = value.value
    }
  })
  let sortedScores = scores.value.sort((a: any, b: any) => b.value - a.value)
  if (
    form.value.primary !== sortedScores[0].name ||
    form.value.secondary !== sortedScores[1].name
  ) {
    form.value.primary = sortedScores[0].name
    form.value.secondary = sortedScores[1].name
    loveLanguageStore()
      .patch(props.loveLanguage?.language_id, form.value)
  }
}

onMounted(async () => {
  if (props.loveLanguage) {
    loveLanguageStore().insert(props.loveLanguage)
    fillScore()
    form.value.fill(props.loveLanguage)
    if(!props.loveLanguage.primary){
       form.value.primary = scores.value[0].name
       form.value.secondary = scores.value[1].name
       loveLanguageStore().patch(props.loveLanguage.language_id,form.value)
    }
  } else {
    form.value['user_id'] = props.userId
    loveLanguageStore().post(form.value)
  }
})
</script>
