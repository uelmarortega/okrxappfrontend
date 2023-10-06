<template>
  <div :style="{ left: `${localLeft}%` }" class="encouragement">
    <component markRaw :is="useCustomEmojis().getComponent(custom_emoji.name)" />
    <div v-if="user" class="avatar-container">
      <UserAvatar :user="user" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref } from 'vue';

// composables
import useCustomEmojis from '@/composables/utils/CustomEmoji/useCustomEmojis';

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';

// store
import { userStore } from '@/stores/user';

const props = defineProps({
  encouragement: {
    type: Object,
    required: true
  },
  left: {
    type: Number
  }
})

// state
const localLeft = ref()

// computed
const user = computed(() => userStore().entries.find((i) => i.user_id == props.encouragement.user_id))
const custom_emoji = computed(() => props.encouragement.data)

onMounted(() => {
  localLeft.value = props.left
})
</script>
<style lang="scss" scoped>
.encouragement {
    position: fixed;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10002;
    pointer-events: none;

    .avatar-container {
        position: absolute;
        right: 0px;
        bottom: 0px;
        transform: scale(0.5) translateX(30px) translateY(20px);
    }
}
</style>