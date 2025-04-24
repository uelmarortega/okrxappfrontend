<template>
    <div class="prompt-container px-3 pb-3 pt-2 bg-white border-b relative dark:border-b-gray-600 dark:bg-black-900">
        <div class="__label text-xs text-muted font-weight-bold mb-2 dark:text-white">
            Prompt
        </div>
        <div class="bg-gray-800 p-3 rounded text-white relative dark:bg-black-600">
            <div ref="prompt" class="line-clamp-3">
                {{ prompt }}
            </div>
            <div class="customize-btn-container p-2">
                <button @click="edit" class="bg-white rounded text-primary px-3 py-2 dark:bg-primary dark:text-white">
                    <Fa :icon="['fal', 'pen']" class="mr-2" />
                    Customize
                </button>
            </div>
        </div>

        <Modal ref="modal">
            <div class="flex flex-col w-[500px] bg-white rounded dark:bg-black-700">
                <div class="flex items-center border-b px-6 py-4 gap-3 dark:border-b-gray-600">
                    <p class="font-bold text-gray-900 dark:text-white">Customize Prompt</p>
                    <div class="ml-auto cursor-pointer dark:text-black-400 dark:hover:text-white" @click="undo" v-tippy="'Restore to default the prompt'">
                        <Fa :icon="['fal', 'rotate-left']" />
                    </div>
                    <Fa :icon="['fal', 'times']" class="cursor-pointer dark:text-black-400 dark:hover:text-white" @click="hide" />
                </div>
                <div class="grow">
                    <div class="p-4">
                        <textarea class="form-control w-full rounded dark:bg-black-600 dark:text-white" v-model="customPrompt" name="prompt" cols="30" rows="10"></textarea>
                        <div class="text-muted text-sm mt-1 dark:text-black-400">
                            Customize and add more specificity with the prompt.
                        </div>
                    </div>
                    <div class="flex px-3 border-t py-2 dark:border-t-gray-600">
                        <div class="ml-auto">
                            <button @click="hide" class="p-3 dark:text-black-400">
                                Cancel
                            </button>
                            <vButton @click="submit" variant="primary">
                                Submit
                            </vButton>
                        </div>
                    </div>
                </div>
            </div>
        </Modal>

        <!-- <b-modal ref="modal" hide-footer title="Customize Prompt" size="lg" header-class="flex align-items-center px-4" centered>
            <template v-slot:modal-header="{ close }">
                <div>
                    <h5 class="modal-title text-dark">Customize Prompt</h5>
                </div>
                <div class="ml-auto">
                    <button @click="undo" class="btn btn-white" v-b-tooltip="{ trigger: 'hover', boundary: 'window' }" title="Restore to default the prompt">
                        <i class="fa-light fa-rotate-left"></i>
                    </button>
                </div>
                <div>
                    <button type="button" aria-label="Close" class="close" @click="close">×</button>
                </div>
            </template>
            <div class="mb-3">
                <textarea class="form-control" v-model="customPrompt" name="prompt" cols="30" rows="10"></textarea>
                <div class="text-muted text-sm mt-1">
                    Customize and add more specificity with the prompt.
                </div>
            </div>
            <div class="flex">
                <div class="ml-auto">
                    <button @click="hide" class="btn btn-white">
                        Cancel
                    </button>
                    <button @click="submit" class="btn btn-primary">
                        Submit
                    </button>
                </div>
            </div>
        </b-modal> -->
    </div>
</template>
<script>
// npm dependencies
import { Button as vButton } from 'flowbite-vue'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'

export default {
    props: {
        prompt: {
            type: String
        },
    },
    components: {
        Modal,
        vButton
    },
    data: () => ({
        customPrompt: null
    }),
    methods: {
        edit() {
            this.customPrompt = this.prompt
            this.$refs.modal.show()
        },
        submit() {
            this.$refs.modal.hide()
            this.$emit('updated', this.customPrompt)
        },
        undo() {
            this.$emit('updated', null)
            this.customPrompt = this.prompt
        },
        hide() {
            this.$refs.modal.hide()
        },
    },
}
</script>
<style lang="scss" scoped>
.prompt-container {
    .__label {
        top: 0px;
        left: 0px;
    }

    .customize-btn-container {
        position: absolute;
        bottom: 0px;
        right: 0px;
    }
}
</style>