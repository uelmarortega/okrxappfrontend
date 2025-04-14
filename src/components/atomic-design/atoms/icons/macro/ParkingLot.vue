<template>
    <svg xmlns="http://www.w3.org/2000/svg" :width="width" :height="height" viewBox="0 0 19.419 23.419" v-if="!isActive">
    <g id="Group_2870" data-name="Group 2870" transform="translate(-1881.587 -203)">
        <path id="Rectangle_2159" data-name="Rectangle 2159" d="M0,0H6.806a0,0,0,0,1,0,0V2.576a3,3,0,0,1-3,3H3a3,3,0,0,1-3-3V0A0,0,0,0,1,0,0Z" transform="translate(1887.624 220.843)" fill="#9ca0b1"/>
        <path id="Icon_awesome-parking" data-name="Icon awesome-parking" d="M17.339,2.25H2.081A2.081,2.081,0,0,0,0,4.331V19.589a2.081,2.081,0,0,0,2.081,2.081H17.339a2.081,2.081,0,0,0,2.081-2.081V4.331A2.081,2.081,0,0,0,17.339,2.25ZM10.4,14.734H8.323v2.081a.7.7,0,0,1-.694.694H6.242a.7.7,0,0,1-.694-.694V7.1a.7.7,0,0,1,.694-.694H10.4a4.161,4.161,0,1,1,0,8.323Zm0-5.548H8.323V11.96H10.4a1.387,1.387,0,1,0,0-2.774Z" transform="translate(1881.587 200.75)" fill="#535a78"/>
    </g>
    </svg>
    <svg xmlns="http://www.w3.org/2000/svg" width="19.419" height="23.419" viewBox="0 0 19.419 23.419" v-else>
    <g id="Group_2870" data-name="Group 2870" transform="translate(-1881.587 -203)">
        <path id="Rectangle_2159" data-name="Rectangle 2159" d="M0,0H6.806a0,0,0,0,1,0,0V2.576a3,3,0,0,1-3,3H3a3,3,0,0,1-3-3V0A0,0,0,0,1,0,0Z" transform="translate(1887.624 220.843)" fill="#4d11f62e"/>
        <path id="Icon_awesome-parking" data-name="Icon awesome-parking" d="M17.339,2.25H2.081A2.081,2.081,0,0,0,0,4.331V19.589a2.081,2.081,0,0,0,2.081,2.081H17.339a2.081,2.081,0,0,0,2.081-2.081V4.331A2.081,2.081,0,0,0,17.339,2.25ZM10.4,14.734H8.323v2.081a.7.7,0,0,1-.694.694H6.242a.7.7,0,0,1-.694-.694V7.1a.7.7,0,0,1,.694-.694H10.4a4.161,4.161,0,1,1,0,8.323Zm0-5.548H8.323V11.96H10.4a1.387,1.387,0,1,0,0-2.774Z" transform="translate(1881.587 200.75)" fill="#4D11F6"/>
    </g>
    </svg>
</template>
<script setup lang="ts">
defineProps({
    isActive: {
        type: Boolean,
        required: false
    },
    width: {
      type: [Number],
      default: 21
    },
    height: {
      type: [Number],
      default: 23
    }
})
</script>
<style lang="scss" scoped>
.dark {
  .white {
    path {
      fill: #ffffff !important;
    }
    
  }
}

.dark {
  .gray {
    path {
        fill: #9ca3af !important;
    }
  }
}

.default {
  path {
    fill: #4b5563 !important;
  }  
}


.warning {
  path {
    fill: #ff8a3c;
  }
}

.success {
  path {
    fill: #0be881;
  }
}

.primary {
  path {
    fill: #4D11F6;
  }
}
</style>

