<template>
  <div class="speech-recognition-container" :class="(focused || inProgress ? 'is-visible' : '') +' '+(isVideoRoomInProgress ? 'is-video-room-in-progress' : '')">
    <div v-if="interimTranscript && inProgress" class="interimResults text-white p-3 rounded text-center">
            {{interimTranscript}}
        </div>
        <div class="mic-btn position-relative">
            <button v-if="!inProgress" @click="start" class="btn shadow position-relative bg-white absolute-center text-primary">
                <div class="absolute-center">
                  <Fa :icon="['fal', 'microphone']" class="text-lg" />
                </div>
            </button>
            <button v-else @click="stop" class="btn shadow position-relative bg-white absolute-center">
                <div class="absolute-center text-success">
                  <Fa :icon="['fal', 'microphone']" class="text-lg" />
                </div>
            </button>
        </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { detect } from 'detect-browser'

import { computed,onMounted,ref } from 'vue'
import jQuery from 'jquery';
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';

//store
import { videoRoomStore } from '@/stores/video_room/video_room'

    // @ts-ignore
var SpeechRecognition = SpeechRecognition || webkitSpeechRecognition;

const isVideoRoomInProgress = computed(() =>{
    return videoRoomStore().entries.find(
      (i: any) => i.video_room_id == videoRoomStore().currentVideoRoomId
    )?.status === 'in-progress'
  })

const recognition = ref()
const target = ref()
const inProgress = ref(false)
const interimTranscript = ref('')
const finalTranscript = ref('')
const originalValue = ref('')
const delay = ref()
const focused = ref(false)


function start(event: any){
  event.preventDefault()
  recognition.value.start()
  jQuery(target.value).trigger('focus')
}

function stop(){
  recognition.value.stop()
  inProgress.value = false
}

function initializeSpeechRecognition() {
    recognition.value = new SpeechRecognition()
    recognition.value.continuous = true
    recognition.value.interimResults = true
    recognition.value.lang = 'en-US'
  
    recognition.value.onstart = () => {
      inProgress.value = true
    }
  
    recognition.value.onspeechend = () => {
      inProgress.value = false
      recognition.value.stop()
    }
  
    recognition.value.onerror = (err:any) => {
      if(err.error === 'network'){
        useToast().error('Something went wrong!', {
          position: 'top-right',
        })
      }
    }
  
    recognition.value.onresult = (event:any) => {
      interimTranscript.value = ""
    
      for(let i=event.resultIndex; i < event.results.length; ++i){
        if(event.results[i].isFinal){
          finalTranscript.value += event.results[i][0].transcript;
        }else{
          interimTranscript.value += event.results[i][0].transcript;
        }
      }

      if(inProgress.value){
        const browser = detect()  
      // @ts-ignore
        if(navigator?.userAgent?.platform === 'macOS' && browser?.name === 'chrome'){
          if(interimTranscript.value.length === 0){
            originalValue.value = target.value.value
          }else{
            target.value.value = originalValue.value + ' '+interimTranscript.value
          }
        }else{
         
          target.value.value =  finalTranscript.value + ' '+interimTranscript.value
        }
       
           target.value.dispatchEvent(new CustomEvent('input'))
      }
    }
  
  }

function watchInputs(){
 
  jQuery(document).on('focus', 'input[type=text]', (evt:any) => {
    const closestElements = jQuery(evt.target).closest('.okrx-container, .okrx-brainstorms-list');
    if(closestElements.length > 0 && jQuery(evt.target).closest('._card-display').length === 0){
      if(inProgress.value){
        stop()
      }

      clearTimeout(delay.value)
      target.value = evt.target
      interimTranscript.value = ''
      originalValue.value = target.value.value
      focused.value = true
    }
  })

  jQuery(document).on('blur', 'input[type=text]', () => {
    if(target.value){
      clearTimeout(delay.value)
      if(originalValue.value !== target.value.value){
        target.value.dispatchEvent(new CustomEvent('change'))
      }

      delay.value = setTimeout(() => {
        focused.value = false
        stop()
      }, 100)

      
    }
  })
}


onMounted(() =>{
  recognition.value = new SpeechRecognition()
  initializeSpeechRecognition()
  watchInputs()
})

</script>
<style lang="scss" scoped>
.speech-recognition-container {
    position: fixed;
    z-index:9999;
    bottom: -50px;
    left: 50%;
    transform: translateX(-50%);
    transition: 500ms ease all;

    &.is-visible {
        bottom: 15px;

        &.is-video-room-in-progress {
            bottom: 65px;
        }
    }

    .mic-btn {
        height: 50px;
        width: 50px;
        font-size: 20px;

        .btn {
            height: 100%;
            width: 100%;
            border-radius: 50%;
            font-size: 20px;
        }
    }

    .interimResults {
        background: #0d161ec7;
        position: absolute;
        bottom: 55px;
        left: 50%;
        transform: translateX(-50%);
        width: 300px;
    }
}
</style>
