<template>
  <div>
    <Popper ref="popper" trigger="click-to-open" placement="bottom-end">
      <template #trigger>
        <slot />
      </template>
      <!-- @vue-ignore -->
      <template #default="{}">
        <div class="w-full p-2 px-3">
          <div>
            <ul class="text-base dark:text-black-400">
              <li class="my-1 cursor-pointer">
                <div class="p-1 px-3 rounded hover:bg-blue-100 flex items-center dark:hover:text-primary" @click="downloadRecording">
                  <Fa :icon="['fal', 'video']" class="mr-2" /> Download Recording
                  <Spinner color="purple" size="4" class="ml-2" v-if="isLoading" />
                </div>
              </li>
              <li class="my-1 cursor-pointer" v-tippy="{
                content: `Transcription downloads are temporarily not available.`,
                placement: 'right'
              }">
                <div class="p-1 px-3 rounded bg-gray-200 text-gray-500 flex items-center dark:bg-black-800">
                  <Fa :icon="['fal', 'message-lines']" class="mr-2" /> Download Transcription
                </div>
              </li>
            </ul>
          </div>
        </div>
      </template>
    </Popper>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed } from 'vue';
import { Spinner } from 'flowbite-vue';
import axios from 'axios'

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';

// types
import type { Session } from '@/types/Session/Session';

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true,
  },
});

const videoUrl = computed(() => props.session?.video_recording_url);
const isLoading = ref(false);

// Function to download the video
const downloadRecording = async () => {
  if (!videoUrl.value) return;

  isLoading.value = true;

  try {
    // Make a request to download the video
    const response = await axios.get(videoUrl.value, {
      responseType: 'blob', // Set response type to blob
    });

    // Create a blob object from the response
    const blob = new Blob([response.data], { type: response.headers['content-type'] });
    const url = window.URL.createObjectURL(blob);

    // Create a link and trigger the download
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', generateFilename()); // Call to generate a filename
    document.body.appendChild(link);
    link.click();

    // @ts-ignore
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error downloading video:', error);
  } finally {
    isLoading.value = false; // Reset loading state
  }
};

// Function to get an auto-generated filename
const generateFilename = () => {
  const timestamp = new Date().toISOString().replace(/[:.-]/g, ''); // e.g., 20241025T070835
  return `video_playback_${timestamp}.webm`;
};

</script>
