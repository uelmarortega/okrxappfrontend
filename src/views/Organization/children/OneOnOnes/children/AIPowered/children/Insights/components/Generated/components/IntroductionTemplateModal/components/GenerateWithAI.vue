<template>
  <div class="text-left">
    <div v-if="!aiInsight">
      <div class="font-medium text-base dark:text-black-400">Generate a custom Introduction with AI</div>

      <div class="flex items-center text-base mt-5 mb-2 gap-1 dark:text-white">
        <Fa :icon="['fal', 'smile']" />
        Tone
      </div>

      <div class="flex flex-wrap gap-2">
        <ButtonAtomic
          v-for="tone in tones"
          :key="tone.name"
          :variant="form.tone === tone.name ? 'primary' : 'light'"
          size="sm"
          class="dark:text-white"
          :class="{ 'dark:!bg-black-900 dark:focus:ring-white dark:focus:ring-opacity-50 dark:focus:ring-2 dark:border-white dark:border': form.tone === tone.name }"
          @click="form.tone = tone.name"
        >
          {{ tone.label }}
        </ButtonAtomic>
      </div>

      <div class="mt-5">
        <label class="mb-2 block text-base dark:text-black-400" for="">
          <Fa :icon="['fas', 'list-ul']" />
          Key points (optional)
        </label>
        <Textarea
          v-model="form.key_points"
          class="mb-1"
          rows="3"
          :placeholder="currentPlaceholder"
        />
      </div>
    </div>
    
    <div v-else>
     
      <div class="flex">
        <div class="font-medium text-base dark:text-black-400">Generated Introduction Preview</div>
        <div class="ml-auto flex items-center gap-1" v-if="!isEditing">
          <Button @click="startEditing" color="light" size="sm" class="border-none dark:!bg-black-600 dark:focus:ring-0" v-tippy="'Edit the introduction'">
            <Fa :icon="['fal', 'pen']"></Fa>
          </Button>
          <Button @click="startRegenerating" color="light" size="sm" class="border-none dark:!bg-black-600 dark:focus:ring-0" v-tippy="'Regenerate the introduction'">
            <Fa :icon="['fal', 'arrows-rotate']" />
          </Button>
        </div>
        <div class="ml-auto flex items-center gap-1" v-else>
          <Button @click="cancelEdit" size="sm" color="light" class="rounded-md dark:!bg-black-600 dark:focus:ring-0">Cancel</Button>
          <Button @click="saveEdit" :disabled="!isChanged" size="sm" color="default" class="rounded-md dark:border dark:!border-gray-600">
            <span class="inline-flex items-center">
              Save
              <Spinner color="purple" v-if="isSaving" class="ml-1" size="3" />
            </span>
          </Button>
        </div>
      </div>

      <div v-if="isEditing" class="text-base mt-3">
        <Textarea rows="2" debounce="500" v-model="formGenerated.content" autoResize />
      </div>

      <div v-else class="flex rounded border border-[#6e3cfd] p-4 bg-[#6e3cfd17] mt-3 dark:border-white">
        <div>
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse dark:text-white" />
        </div>
        <div>
          <!-- <div class="font-semibold">Generated Template</div> -->
          <div class="mb-4 dark:text-white">
            {{ aiInsight }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue';
import { Button, Spinner } from 'flowbite-vue';
import Swal from 'sweetalert2'

// types
import type { Session } from '@/types/Session/Session';
import type { User } from '@/types/User/User';

// lib
import Form from '@/lib/Form'

// common components
import Textarea from '@/components/atomic-design/atoms/Textarea.vue';
import ButtonAtomic from '@/components/atomic-design/atoms/Button.vue';

const props = defineProps({
  userMember: {
    type: Object as PropType<User>,
    required: true
  },
  aiInsight: {
    type: String,
    default: null
  },
  form: {
    type: Object,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  },
});

const tones = [
  { name: 'friendly', label: 'Friendly', placeholderTemplate: 'I want to create a warm and welcoming atmosphere with {name}. Make them feel comfortable to share openly.' },
  { name: 'supportive', label: 'Supportive', placeholderTemplate: 'I want to show {name} that I\'m here to help and support their growth. Acknowledge their efforts.' },
  { name: 'professional', label: 'Professional', placeholderTemplate: 'I want to maintain a structured and focused discussion with {name}. Focus on goals and objectives.' },
  { name: 'motivational', label: 'Motivational', placeholderTemplate: 'I want to energize and inspire {name}. Highlight their achievements and potential.' },
  { name: 'collaborative', label: 'Collaborative', placeholderTemplate: 'I want to foster a partnership approach with {name}. Emphasize our shared goals and teamwork.' },
  { name: 'reflective', label: 'Reflective', placeholderTemplate: 'I want to encourage {name} to think deeply about their journey. Focus on learning and insights.' },
  { name: 'appreciative', label: 'Appreciative', placeholderTemplate: 'I want to recognize {name}\'s contributions and impact. Highlight specific accomplishments.' },
];

const formGenerated = ref<Form>(
  new Form({
    content: null
  })
)

const emit = defineEmits(['startEditing', 'cancelEditing', 'saveEdit', 'startRegenerating']);

let abortController: AbortController
const isEditing = ref(false);
const isSaving = ref(false);
const originalContent = ref('');
const isChanged = computed(() => formGenerated.value.content !== originalContent.value);

const currentPlaceholder = computed(() => {
  const selectedTone = tones.find(t => t.name === props.form.tone);
  if (selectedTone) {
    return selectedTone.placeholderTemplate.replace('{name}', props.userMember?.profile?.first_name || 'the team member');
  }
  return `I want ${props.userMember?.profile?.first_name} to feel comfortable sharing openly. Share your key points here...`;
});

function startEditing() {
  if (props.aiInsight) {
    // Make sure to load the data when editing starts
    formGenerated.value.content = props.aiInsight;
    originalContent.value = props.aiInsight;
  }
  isEditing.value = true;
  emit('startEditing')
}

function cancelEdit() {
  formGenerated.value.content = originalContent.value;
  isEditing.value = false;
  emit('cancelEditing')
}

async function saveEdit() {
  if (props.aiInsight) {

    if (abortController) {
      abortController.abort()
    }

    abortController = new AbortController()

    isSaving.value = true
    emit('saveEdit', formGenerated.value)
    originalContent.value = formGenerated.value.content;

    setTimeout(() => {
      isEditing.value = false;
      isSaving.value = false
    }, 500);
  }
}

function startRegenerating() {

  Swal.fire({
    title: 'Are you sure?',
    text: 'This will remove the current introduction and generate a new one.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, proceed!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
  }).then((result) => {
    if (result.isConfirmed) {
      emit('startRegenerating')
    }
  })
}

</script> 