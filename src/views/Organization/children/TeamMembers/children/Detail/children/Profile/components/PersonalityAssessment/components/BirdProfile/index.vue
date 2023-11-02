<template>  
<div class="w-[50%]">
    <div class="w-[230px]">
        <p class="text-gray-600 mb-1">Tick Bird Profile</p>
        <Dropdown dontCloseOnContentClick align="right" width="[220px]">
            <template #trigger>
                <div v-if="hasBirdProfile && (form.primary || form.secondary)" class="flex py-1">
                    <div class="cursor-pointer">
                        <Tooltip :triggerElId="1">
                            Primary
                        </Tooltip>
                        <img :id="1" class="rounded-full border mr-2" :src="`/src/assets/images/bird_profile/${form.primary}.svg`" />
                    </div>
                    <div class="cursor-pointer" >
                        <Tooltip :triggerElId="2">
                            Secondary
                        </Tooltip>
                        <img :id="2" class="rounded-full border" :src="`/src/assets/images/bird_profile/${form.secondary}.svg`" />
                    </div>
                </div>
                <div v-else class="flex rounded-full border w-6 h-6 items-center justify-center border-dashed border-gray-500 cursor-pointer">
                    <Fa :icon="['fal', 'plus']" class="text-gray-500"/>
                </div>
                
            </template>
            <template #content>
                <div class="pt-2 ">
                    <p class="px-2 text-gray-600 mb-1 text-[14px]">Add scores to determine primary and secondary</p>
                    <div class="text-sm w-full hover:bg-gray-300" >
                        <div class="flex p-3 w-full">
                            <Eagle :birdProfile="birdProfile" @updateScore="updatePrimarySecondary"/>
                        </div>
                    </div>
                    <div class="text-sm w-full flex flex-row hover:bg-gray-300">
                        <div class="flex p-3 w-full">
                            <Peacock :birdProfile="birdProfile" @updateScore="updatePrimarySecondary"/>
                        </div>
                    </div>
                    <div class="text-sm w-full flex flex-row hover:bg-gray-300">
                        <div class="flex p-3 w-full">
                            <Owl :birdProfile="birdProfile"  @updateScore="updatePrimarySecondary"/>
                        </div>
                    </div>
                    <div class="text-sm w-full flex flex-row hover:bg-gray-300">
                        <div class="flex p-3 w-full">
                            <Dove :birdProfile="birdProfile" @updateScore="updatePrimarySecondary"/>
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
import { type PropType, computed, onMounted, ref} from 'vue';
// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

//related
import Eagle from './components/Eagle.vue'
import Peacock from './components/Peacock.vue'
import Owl from './components/Owl.vue'
import Dove from './components/Dove.vue'

//type
import type { BirdProfile } from '@/types/Profile/BirdProfile';

//store
import { birdProfileStore } from '@/stores/bird_profile';

import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue';

const props = defineProps({
    birdProfile: {
    type: Object as PropType<BirdProfile>,
    default: null
  },
  userId:{
    type:Number,
    default:null
  }
})

const hasBirdProfile = computed(() => {
    return props.birdProfile ? true : false
})

const form = ref<Form>(new Form({
  primary: null,
  secondary:null,
}))

const scores = ref([
    {
        name: "eagle",
        condition: 'eagle_score',
        value: null,
    },
    {
        name: "dove",
        condition: 'dove_score',
        value: null,
    },
    {
        name: "peacock",
        condition: 'peacock_score',
        value: null,
    },
    {
        name: "owl",
        condition: 'owl_score',
        value: null,
    },
])

function fillScore(){
   scores.value.find((i) => {
       i.value = props.birdProfile[i.condition]
   })
}

function updatePrimarySecondary(value:any){
    scores.value.find((i) => {
        if(i.name === value.name){
            i.value = value.value
        }
   })
   let sortedScores = scores.value.sort((a, b) => b.value - a.value);
   if(form.value.primary !== sortedScores[0].name ||  form.value.secondary !== sortedScores[1].name){
       form.value.primary = sortedScores[0].name
       form.value.secondary = sortedScores[1].name
        birdProfileStore().patch(props.birdProfile?.bird_profile_id, form.value).then(()=>{
            console.log('updated')
        }).catch(() => {
            console.log('error')
        })

   }
  

}

onMounted(async() => {
    if(props.birdProfile){
        birdProfileStore().insert(props.birdProfile)
        form.value.fill(props.birdProfile)
        fillScore()
    }else{
        form.value['user_id'] = props.userId
        birdProfileStore().post(form.value)
    }
})

</script>