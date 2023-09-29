<template>
    <div class="relative inline-block text-left">
        <div>
            <button
                @click="toggleDropdown"
            >
                <slot name="selected"/>
            </button>
        </div>
            <div v-if="isOpen" class="absolute mt-2 w-[250px] rounded-md shadow-lg bg-white z-40">
            <div class="p-2">
                <input
                    v-model="inputValue"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-blue-200"
                    placeholder="Type to filter"
                />
            </div>
                <PerfectScrollbar ref="scrollbar" class="absolute max-h-64">
                <div
                    v-for="(option, index) in options"
                    :key="index"
                    @click="selectOption(option)"
                    class="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                >
                    <div class="flex" v-if="displayIcon" >
                    <img
                            class="mr-2 w-[22px] h-[15px]"
                            :src="option.flag"
                            />
                            <span >{{ option[displayName] }}</span>
                    </div>
                    <div v-else>{{  option[displayName] ?  option[displayName] : option}}</div>
                </div>
            </PerfectScrollbar>
          

        </div>
        <slot name="required"/>
</div>
</template>
<script setup lang="ts">
import { computed, ref, watch } from 'vue';

import Input from '@/components/atomic-design/atoms/Input.vue';

import { PerfectScrollbar } from "vue3-perfect-scrollbar";


const isOpen = ref(false)
const selectedOption = ref(null)
const inputValue = ref('')
const scrollbar = ref(null)


const emit = defineEmits(['change:inputValue'])
defineProps({
    options: {
    type: Object,
    required: true
  },
  displayIcon:{
    type:Boolean,
    default:false
  },
  displayName:{
    type:String,
    require:false
  }
  
})


watch(inputValue, (newValue) => {
    emit('change:inputValue', newValue)
})

const toggleDropdown = () => {
    isOpen.value = !isOpen.value;
}
const selectOption = (option:any) => {
    selectedOption.value = option
    isOpen.value = false
}
</script>