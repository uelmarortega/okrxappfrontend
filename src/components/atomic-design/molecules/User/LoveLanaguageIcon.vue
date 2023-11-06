<template>
    <div class="flex" v-if="loveLanguage">
        <img :id="`${user.user_id}-primary-love`" class="rounded-full mr-1" 
        :class="height" :src="primaryLoveLanguageImage" @mouseenter="primaryMouseHover = true" @mouseleave="primaryMouseHover = false"/>
        <img :id="`${user.user_id}-secondary-love`" class="rounded-full" 
        :class="height" :src="secondaryLoveLanguageImage" @mouseenter="secondaryMouseHover = true" @mouseleave="secondaryMouseHover = false"/>
        <Tooltip :trigger-el-id="`${user.user_id}-primary-love`">
            {{ primaryLoveLanguage.value }}% - {{primaryLoveLanguage.name}}
        </Tooltip>
        <Tooltip :trigger-el-id="`${user.user_id}-secondary-love`">
            {{ secondaryLoveLanguage.value }}%  - {{secondaryLoveLanguage.name}}
        </Tooltip>
    </div>
</template>
<script setup lang="ts">
//npm 
import { type PropType, computed, ref, onMounted } from 'vue';

//type
import type { User } from '@/types/User/User';


//atomic 
import Tooltip from '../../atoms/Tooltip.vue';

const props = defineProps({
    user:{
        type: Object as PropType<User>,
        default: null
    },
    height: {
       type: String,
       default: "h-6"
    }
})

const primaryMouseHover = ref(false)
const secondaryMouseHover = ref(false)

const scores = ref([
        {
            name: "Acts of Service",
            picture_name:'acts_of_service',
            condition: 'acts_of_service_score',
            value: null,
        },
        {
            name: "Physical Touch",
            picture_name:'physical_touch',
            condition: 'physical_touch_score',
            value: null,
        },
        {
            name: "Quality Time",
            picture_name:'quality_time',
            condition: 'quality_time_score',
            value: null,
        },
        {
            name: "Receiving Gifts",
            picture_name:'receiving_gifts',
            condition: 'receiving_gifts_score',
            value: null,
        },
        {
            name: "Words of Affirmation",
            condition: 'words_of_affirmation_score',
            value: null,
        },
])

const loveLanguage = computed(() => {
    // @ts-ignore
    return props.user?.love_language ? props.user?.love_language : false
})

const primaryLoveLanguage = computed(() => {
    let sortedScores = [...scores.value].sort((a: any, b: any) => b.value - a.value);
    return sortedScores[0]
})

const secondaryLoveLanguage = computed(() => {
    let sortedScores = [...scores.value].sort((a: any, b: any) => b.value - a.value);
    return sortedScores[1]
})

const primaryLoveLanguageImage = computed(() =>{
    return primaryMouseHover.value ? `/src/assets/images/love_language_icons/${primaryLoveLanguage.value.picture_name}_solid.svg` :
    `/src/assets/images/love_language_icons/${primaryLoveLanguage.value.picture_name}.svg`
})

const secondaryLoveLanguageImage = computed(() =>{
    return secondaryMouseHover.value ? `/src/assets/images/love_language_icons/${secondaryLoveLanguage.value.picture_name}_solid.svg` :
    `/src/assets/images/love_language_icons/${secondaryLoveLanguage.value.picture_name}.svg`
})

function fillScore(){
       scores.value.find((i) => {
           i.value = loveLanguage.value[i.condition]
       })
    }

onMounted(() => {
    fillScore()
})
</script>