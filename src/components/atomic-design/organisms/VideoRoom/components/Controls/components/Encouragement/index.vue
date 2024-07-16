<template>
  <div class="relative">
    <div v-if="showEmojis" class="reactions-list rounded shadow flex">
      <div
        @click="sendReaction(emoji)"
        class="transition-transform p-2 px-3 hover:translate-y-[-5px] cursor-pointer active:translate-y-0"
        v-for="emoji in customEmojis"
        :key="emoji.name"
      >
        <!-- @vue-ignore -->
        <component markRaw :is="useCustomEmojis().getComponent(emoji.name)" />
      </div>
    </div>
    <button
      @click="showEmojis = !showEmojis"
      v-tippy="{ content: 'Emojis' }"
      class="w-[40px] text-white p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center"
    >
      <Fa v-if="showEmojis" :icon="['fas', 'face-smile']" />
      <Fa v-else :icon="['fal', 'face-smile']" />
    </button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, onMounted, computed, ref } from 'vue'

// store
import { customEmojiStore } from '@/stores/emoji/custom_emoji'
import { videoRoomStore } from '@/stores/video_room/video_room'

// type
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom'

// composables
import useCustomEmojis from '@/composables/utils/CustomEmoji/useCustomEmojis'

const props = defineProps({
  videoRoom: {
    type: Object as PropType<VideoRoom>,
    required: true
  },
  isShownByDefault: {
    type: Boolean,
    default: true
  },
})

// state
const showEmojis = ref(true)

// computed
const customEmojis = computed(() =>
  [...customEmojiStore().entries].sort((a, b) => a.order - b.order)
)

// methods
function sendReaction(custom_emoji: any) {
  videoRoomStore().broadcastData(
    {
      type: 'encouragement_emoji',
      seconds_to_expire: 2,
      data: custom_emoji,
      video_room_id: props.videoRoom.video_room_id
    },
    props.videoRoom.video_room_id
  )
}

onMounted(() => {
  showEmojis.value = props.isShownByDefault
})
</script>
<style scoped lang="scss">
.reactions-list {
  background: #0a143a;
  position: absolute;
  bottom: calc(100% + 20px);
  left: 50%;
  transform: translateX(-50%);
  white-space: break-spaces;
  text-align: left;

  .reaction-item {
    cursor: pointer;
    padding: 11px;

    img {
      transition: 200ms ease all;
      height: 28px;
    }

    &:hover {
      & img {
        transform: translateY(-4px);
      }
    }

    &:active {
      & img {
        transform: translateY(0px);
      }
    }
  }

  &::after {
    content: '';
    width: 0;
    height: 0;
    border-left: 10px solid transparent;
    border-right: 10px solid transparent;
    border-top: 10px solid#0a143a;
    top: 100%;
    transform: translateX(-50%);
    position: absolute;
    left: 50%;
  }
}
</style>
