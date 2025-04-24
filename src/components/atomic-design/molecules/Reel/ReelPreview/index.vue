<template>
  <Modal ref="modal">
    <div class="h-[710px] w-[400px] rounded relative bg-white dark:bg-black-700">
      <VideoFeed v-if="file" class="video-feed" :muted="muted" :reel="reel" />

      <div class="header p-4 flex">
        <div class="flex grow items-center" v-if="creator">
          <div class="mr-2">
            <UserAvatar :user="creator" />
          </div>
          <div>
            <div class="text-white line-clamp-1 dark:text-white">
              {{ creator.profile?.full_name }}
            </div>
            <div class="text-sm text-white line-clamp-1 dark:text-black-400">
              {{ creator.profile?.role }}
            </div>
          </div>
        </div>
        <div>
          <button @click="unmute" class="btn text-white p-0">
            <Fa :icon="['fas', (muted ? 'volume-xmark' : 'volume-high')]" class="text-[30px]" />
          </button>
        </div>
      </div>

      <div v-if="reel.enable_caption && reel.caption" class="footer text-white p-4 pt-5">
        <div v-html="caption" class="caption mb-3"></div>
        <!-- <CommentBox/> -->
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed } from 'vue'

// types
import type { Reel } from '@/types/Reel/Reel'

// stores
import { userStore } from '@/stores/user';

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import UserAvatar from '../../UserAvatar.vue';

// relative components
import VideoFeed from './components/VideoFeed/index.vue'

const props = defineProps({
  reel: {
    type: Object as PropType<Reel>,
    required: true
  },
})

// state
const modal = ref<typeof Modal>()
const muted = ref(false)

// computed
const file = computed(() => props.reel.files[0])
const creator = computed(() => userStore().entries.find(i => i.user_id === props.reel.created_by))
const caption = computed(() => (props.reel.caption || '').replace(/[\n\r]/g,'<br/>'))

// methods
function show() {
  if (modal.value) {
    modal.value.show()
  }
}
function hide() {
  if (modal.value) {
    modal.value.hide()
  }
}
function unmute() {
  muted.value = !muted.value
}

defineExpose({
  show,
  hide
})
</script>
<style lang="scss" scoped>
.reel-view {
    position: relative;
    width: 400px;
    height: 711px;

    .video-feed {
        position: absolute;
        height: 100%;
        width: 100%;
        left: 0px;
        top: 0px;
    }
}

.footer {
    position: absolute;
    bottom: 0px;
    width: 100%;
    left: 0px;
    border-radius: 0px 0px 0.35rem  0.35rem;
    background: linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgb(0 0 0 / 43%) 36px, rgba(0, 0, 0, 0.53) 47.1%, rgba(0, 0, 0, 0.55) 52.9%, rgba(0, 0, 0, 0.648) 58.8%, rgba(0, 0, 0, 0.741) 64.7%, rgba(0, 0, 0, 0.825) 71%, rgba(0, 0, 0, 0.896) 77.5%, rgba(0, 0, 0, 0.951) 84.5%, rgba(0, 0, 0, 0.987) 91.9%, black 100%) repeat-x bottom left;
}

.header {
    position: absolute;
    top: 0px;
    width: 100%;
    left: 0px;
    border-radius: 0.35rem  0.35rem 0px 0px;
    background: linear-gradient(to top, rgba(0, 0, 0, 0) 0%, rgb(0 0 0 / 43%) 36px, rgba(0, 0, 0, 0.53) 47.1%, rgba(0, 0, 0, 0.55) 52.9%, rgba(0, 0, 0, 0.648) 58.8%, rgba(0, 0, 0, 0.741) 64.7%, rgba(0, 0, 0, 0.825) 71%, rgba(0, 0, 0, 0.896) 77.5%, rgba(0, 0, 0, 0.951) 84.5%, rgba(0, 0, 0, 0.987) 91.9%, black 100%) repeat-x bottom left;
}
</style>
<style lang="scss">
.reel-view-modal {
    .modal-dialog {
        width: 400px;

        .modal-content {
            border-radius: 0.35rem;
        }
    }
}
</style>