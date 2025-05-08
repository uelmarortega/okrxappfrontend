<template>
    <div class="bg-light h-full dark:bg-black-700">
        <div class="h-full flex flex-col">
            <div v-if="objectiveKeyResult" class="px-3 pt-2 pb-3 bg-white border-b dark:border-b-gray-600 dark:bg-black-700">
                <div class="text-xs text-muted font-bold mb-1 dark:text-white">
                    Objective and Key Result
                </div>
                <ObjectiveKeyResult class="mb-3" :objectiveKeyResult="objectiveKeyResult" ref="objectiveKeyResult" />
                <Prompt :prompt="prompt" @updated="handlePromptUpdated"/>
            </div>
            <div class="grow relative">
                <PerfectScrollbar class="!absolute w-full h-full px-3 pt-2 pb-3">
                    <div class="text-xs text-muted font-weight-bold mb-2 dark:text-white" v-if="xFactors.length > 0">
                        XFactor Suggestions
                    </div>
                    <Draggable class="draggable-list" handle=".drag-objective_key_result" :sort="false" :list="xFactors"
                        itemsNoMarginBottom hideHandle :group="sortGroup" dragButtonTop="20px">
                        <template v-slot:body="{ index, item }">
                            <div class="flex mb-3 drag-objective_key_result cursor-grab">
                                <div class="mr-2 dark:text-black-400">
                                    {{ index + 1 }}.
                                </div>
                                <Item class="flex-1" :xFactor="item" />
                            </div>
                        </template>
                    </Draggable>
                    <div class="text-danger" v-if="somethingWentWrong">
                        An error occurred during OpenAI request. <button @click="tryAgain" class="btn btn-link p-0">Try
                            again.</button>
                    </div>
                    <div v-else-if="loading">
                        <LoaderPlaceholder class="mb-3" />
                        <div class="text-center">
                            <button @click="cancelCurrentRequest" type="button"
                                class="border border-primary text-primary px-3 py-2 rounded dark:border-white dark:text-white">
                                <Fa :icon="['fas', 'stop']" class="mr-2" />
                                Stop Response
                            </button>
                        </div>
                    </div>
                    <div class="text-center" v-else>
                        <button @click="moreSuggestions" class="bg-primary text-white px-3 py-2 rounded">
                            Give More Suggestions
                        </button>
                    </div>
                </PerfectScrollbar>
            </div>
            <div class="p-3 flex border-t dark:border-t-gray-600">
                <div class="mr-3 dark:text-white">
                    <Fa :icon="['fal', 'arrows-up-down-left-right']" />
                </div>
                <div class="grow text-sm text-gray-500 dark:text-black-400">
                    Drag to the OKRx and Scoreboards list the suggestions that suits you.
                    You can also drag the Objective and Key Result on the top most.
                </div>
            </div>
        </div>
    </div>
</template>
<script>
// stores
import { departmentStore } from '@/stores/department/department'
import { openAiStore } from '@/stores/open_ai/open_ai'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import ObjectiveKeyResult from './components/ObjectiveKeyResult'
import Item from './components/Item'
import Prompt from './components/Prompt'

export default {
    props: {
        user: {
            type: Object
        },
        huddle: {
            type: Object,
        },
        okrxableType: {
            type: String,
            default: 'huddle'
        },
    },
    components: {
        LoaderPlaceholder,
        ObjectiveKeyResult,
        Item,
        Prompt,
        Draggable
    },
    computed: {
        computedUser() {
            return this.user
        },
        positionTitle() {
            return this.user.profile.role
        },
        xFactors() {
            var split = this.result.split('')
            var items = []

            split.map((char, index) => {
                if (char == '}') {
                    var stop = false
                    var _index = index
                    var str = ''
                    while (!stop && _index > -1) {
                        str = split[_index] + str
                        _index

                        if (split[_index] == '{') {
                            stop = true

                            items.push({ okrxable_type: 'ai-suggestion', ...JSON.parse(str) })
                        }

                        _index--
                    }
                }
            })

            return items
        },
        formatterPrompt() {
            var prompt = ''
            prompt += '\n\nFor each action, write them in the format of VERB, QUANTITY, ACTION, QUALITY and CONSISTENCY.'
            prompt += '\n\nQuantity - Should  be a number, amount of money or percentage.'
            prompt += '\n\nQuality  - A standard to be followed when doing the action.'
            prompt += '\n\nCONSISTENCY - Should only be either weekly or daily.'
            prompt += '\n\n'
            prompt += '\n\nIf the item referred to with quality relies on making a call, sending an email or communication, then include "a GoTeam AI prompt template" in the answer.'
            prompt += '\n\nPlease note that "weekly" is not an option for "quanity" in the answer. If you are struggling for an answer for quality, consider "using best practice checklist", or "using the approved procedure".'
            prompt += 'example:'
            prompt += '\n[{'
            prompt += '\n"verb": "deliver",'
            prompt += '\n"quantity": "3", // this needs to be a integer and remove any commas or special characters'
            prompt += '\n"action": "feature requests",'
            prompt += '\n"quality": "using approved designs",'
            prompt += '\n"consistency": "daily"'
            prompt += '\n}]'
            prompt += '\n\n'
            prompt += 'Return Output as a JSON Array. Remove any wrapper text on the response.\n\n'

            return prompt
        },
        department() {
            return departmentStore().entries.find(i => i.department_id === this.huddle.department_id)
        },
        prompt() {
            if (this.customPrompt) {
                return this.customPrompt
            } else if (this.objectiveKeyResult) {
                var prompt = ''

                switch (this.okrxableType) {
                    case 'huddle':
                        prompt += `Being the ${this.department?.name} department responsible for the goal to, ${this.objectiveKeyResult.outcome}.`
                        break
                    case 'user':
                        if (this.positionTitle != 'Unassigned' && this.positionTitle != null) {
                            prompt += 'As a ' + this.positionTitle + ` responsible for the goal to, ${this.objectiveKeyResult.outcome}.`
                        } else {
                            prompt += this.objectiveKeyResult.outcome
                        }
                        break
                }
                prompt += '\n\nBased on this goal, give 20 action items that can be done weekly or daily to positively influence the goal.'

                return prompt
            }
            
            return
        },
        sortGroup() {
            return { name: 'xfactors', pull: 'clone', put: false }
        },
    },
    data: () => ({
        result: '',
        loading: false,
        objectiveKeyResult: null,
        compositePrompt: '',
        currentBatchResult: [],
        customPrompt: null,
        abortController: null,
        somethingWentWrong: false,
        timeout: 0,
    }),
    methods: {
        submit() {
            this.cancelCurrentRequest()
            this.abortController = new AbortController()

            this.result = ''
            this.loading = true
            this.somethingWentWrong = false
            this.compositePrompt = this.prompt + this.formatterPrompt
            this.currentBatchResult = []
            openAiStore()
              .generateCompletion(this.compositePrompt, null, this.abortController)
              .then((data) => {
                this.typingEffect(data)
                this.currentBatchResult.push(data)
              })
              .catch(() => {
                this.somethingWentWrong = true
              })
              .finally(() => {
                this.loading = false
              })
        },
        moreSuggestions() {
            this.cancelCurrentRequest()
            this.abortController = new AbortController()

            this.loading = true
            this.compositePrompt += JSON.stringify(this.currentBatchResult)
            this.compositePrompt += '\n\n'
            this.compositePrompt += 'Give more suggestions in a JSON format:'
            this.currentBatchResult = []
            openAiStore()
              .generateCompletion(this.compositePrompt, null, this.abortController)
              .then((data) => {
                this.typingEffect(data)
                this.currentBatchResult.push(data)
              })
              .catch(() => {
                this.somethingWentWrong = true
              })
              .finally(() => {
                this.loading = false
              })
        },
        tryAgain() {
            this.somethingWentWrong = false
            if (this.result.length > 0) {
                this.moreSuggestions()
            } else {
                this.submit()
            }
        },
        cancelCurrentRequest() {
            // cancel previous request if there is any
            if (this.abortController) {
                this.abortController.abort()
            }

            this.loading = false
        },
        handlePromptUpdated(data) {
            this.customPrompt = data

            if (data) {
                this.submit()
            }
        },
        generateXFactors(data) {
            this.objectiveKeyResult = data
            this.submit()
        },
        typingEffect(data) {
          let index = 0;

          this.timeout = setInterval(() => {
            this.result += JSON.stringify(data[index]);
            index++;
            if (index === data.length) {
              clearInterval(this.timeout);
            }
          }, 200);
        },
    },
    unmounted() {
      clearInterval(this.timeout);
    }
}
</script>