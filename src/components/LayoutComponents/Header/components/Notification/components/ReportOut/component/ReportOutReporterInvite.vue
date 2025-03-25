<template>
  <!-- @vue-ignore -->
<router-link :to="notificationRedirectRoute" class="flex flex-row" >
<div class="w-[60px] h-full ">
  <Fa :icon="['fal', 'chart-mixed']" class="text-indigo-700 text-[35px] text-center"/>
</div>
<div class="w-[310px]">
    <span class="text-[0.78rem] text-[#535A78]">
      <b>{{  fullName }}</b> has invited you as a reporter to a Report Out session. <br/>
      <b>{{ reportOutName }}</b>
    </span>
    <div class="text-xs text-gray-500">{{currentDate}}</div>
</div>
</router-link>
</template>

<script setup lang="ts">
//npm
import { computed, type PropType } from 'vue';
//type
import type { Notification } from '@/types/Notification/Notification'



const props = defineProps({
  notification:{
  type: Object as PropType<Notification>,
  required:true
  },
  currentDate:{
  type:String,
  required:true
  }
})

const notificationRedirectRoute = computed(() => {
return props.notification.data.data.report_out_id? { name: 'report_out', params: {report_out_id: props.notification.data.data.report_out_id}} : 
'/' 
})

const notifier = computed(() => {
  return props.notification.data.notifier
})

const reportOutName = computed(() => {
  return props.notification.data.data.report_out_name
})

const fullName = computed(() => {
  if(notifier.value.profile && notifier.value.profile.full_name){
    return notifier.value.profile.full_name
  }else{
    return ''
  }
})



</script>