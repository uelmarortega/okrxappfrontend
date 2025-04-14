<template>
    <div class="bg-light h-full dark:bg-black-700">
        <div class="h-full flex flex-col">
            <Prompt :prompt="prompt" @updated="handlePromptUpdated" />
            <div class="grow relative">
                <PerfectScrollbar class="!absolute w-full h-full px-3 pt-2 pb-3">
                    <div class="text-xs text-muted font-bold mb-3 dark:text-white" v-if="objectiveKeyResults.length > 0">
                        Objective and Key Result Suggestions
                    </div>
                    <Draggable class="draggable-list" handle=".drag-objective_key_result" :sort="false"
                        :list="objectiveKeyResults" itemsNoMarginBottom hideHandle :group="sortGroup"
                        dragButtonTop="20px">
                        <template v-slot:body="{ index, item }">
                            <div class="flex mb-3 drag-objective_key_result cursor-grab">
                                <div class="mr-2 dark:text-black-400">
                                    {{ index + 1 }}.
                                </div>
                                <Item class="grow" :objectiveKeyResult="item"
                                    @generateXFactors="handleGenerateXFactors" />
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
                    You can also hover over to the Goal and click the "Generate XFactors" button.
                </div>
            </div>
        </div>
    </div>
</template>
<script>
// stores
import { authStore } from '@/stores/auth'
import { huddleUserStore } from '@/stores/huddle/huddle_user'
import { userStore } from '@/stores/user'
import { openAiStore } from '@/stores/open_ai/open_ai'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'

// relative components
import Item from './components/Item'
import Prompt from './components/Prompt'
import { departmentStore } from '@/stores/department/department'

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
        Item,
        Prompt,
        Draggable
    },
    computed: {
        organization() {
            return authStore().currentOrganization
        },
        computedUser() {
            return this.user
        },
        positionTitle() {
            return this.user.profile.role
        },
        department() {
            return departmentStore().entries.find(i => i.department_id === this.huddle.department_id)
        },
        objectiveKeyResults() {
            var split = this.result.split('')
            var items = []

            split.map((char, index) => {
                if (char == '}') {
                    var stop = false
                    var _index = index
                    var str = ''
                    while (!stop && _index > -1) {
                        if (index - 2 == _index && split[_index] == ',') {
                            // don't include. ','. It will cause a syntax error
                        } else {
                            str = split[_index] + str
                        }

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
            prompt += '\n\n'
            prompt += 'example:'
            prompt += '\n[{'
            prompt += '\n"goal": "Slam dunk seats",'
            prompt += '\n"outcome": "Hire new team members from 100 to 600 by July ' + (new Date().getFullYear()) + '",'
            prompt += '\n"action": "Hire",'
            prompt += '\n"measure": "new team members",'
            prompt += '\n"measurement_type": "number", // this can be number, percentage, or amount (amount means money)'
            prompt += '\n"start_value": "100", // this needs to be a integer and remove any commas or special characters'
            prompt += '\n"target_value": "600", // this needs to be a integer and remove any commas or special characters'
            prompt += '\n}]'
            prompt += '\n\nGOAL - Big hairy audacious goal. Should be concise.'
            prompt += '\n\nOUTCOME - Should be measurable and composed of a verb, action, starting value and target value, and an end date.'
            prompt += '\n\nExtract the following from the outcome: action, measure, start_value, target_value'
            prompt += '\n\n'
            prompt += 'Return Output as a JSON Array. Remove any wrapper text on the response.\n\n'
            return prompt
        },
        prompt() {
            if (this.customPrompt) {
                return this.customPrompt
            } else {
                var prompt = ''

                switch (this.okrxableType) {
                    case 'huddle':
                        if (this.organization.industries && this.organization.industries.length > 0) {
                            prompt += 'Our company is in the '
                            this.organization.industries.map((industry, index) => {
                                if (this.organization.industries.length - 1 == index && this.organization.industries.length > 1) {
                                    prompt += 'and ' + industry.primary_name
                                } else {
                                    prompt += industry.primary_name + ' '
                                }
                            })

                            prompt += this.organization.industries.length > 1 ? ' industries.' : ' industry.'
                            prompt += '\n\n'
                        }
                        prompt += `What can a team in the ${this.department?.name} department do to deliver value to the company?`
                        prompt += '\n\n'
                        // if(this.huddle.manifesto) {
                        //     var div = document.createElement('div')
                        //     div.innerHTML = this.huddle.manifesto
                        //     prompt += `It might be helpful for you to know a little about the team.`
                        //     prompt += '\nHere is there team purpose/manifesto written in HTML:'
                        //     prompt += '\n\n """""""""'
                        //     prompt += '\n\n'
                        //     prompt += div.innerText
                        //     prompt += '\n\n """""""""'

                        // }

                        prompt += 'What are the 5 most important GOAL/OUTCOME for this team in the year ' + (new Date().getFullYear()) + ':'
                        break;
                    case 'user':
                        if (this.organization.industries && this.organization.industries.length > 0) {
                            prompt += 'Our company is in the '
                            this.organization.industries.map((industry, index) => {
                                if (this.organization.industries.length - 1 == index && this.organization.industries.length > 1) {
                                    prompt += 'and ' + industry.primary_name
                                } else {
                                    prompt += industry.primary_name + ' '
                                }
                            })

                            prompt += this.organization.industries.length > 1 ? ' industries' : ' industry'
                            prompt += '\n\n'
                        }
                        prompt += `As a ${this.positionTitle}, what can I do to deliver value to the company?`
                        prompt += '\n\nWhat are the 5 most important GOAL/OUTCOME for this position in the year ' + (new Date().getFullYear()) + ':'
                        break;
                }

                return prompt
            }
        },
        sortGroup() {
            return { name: 'okr', pull: 'clone', put: false }
        },
        users() {
            return huddleUserStore().entries.filter(i => i.huddle_id == this.huddle.huddle_id).map(i => userStore().entries.find(y => i.user_id === y.user_id))
        },
    },
    data: () => ({
        selectedOkrxBrainstormable: false,
        result: '',
        loading: false,
        compositePrompt: '',
        currentBatchResult: [],
        customPrompt: null,
        abortController: null,
        somethingWentWrong: false,
        timeout: 0
    }),
    methods: {
        handleSelected(data) {
            this.selectedOkrxBrainstormable = true
            this.$emit('selectOkrxBrainstormable', data)
            setTimeout(() => {
                this.submit()
            }, 10)
        },
        submit() {
            this.cancelCurrentRequest()
            this.abortController = new AbortController()

            this.result = ''
            this.loading = true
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
        handleGenerateXFactors(data) {
            this.cancelCurrentRequest()

            this.$emit('generateXFactors', data)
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
    mounted() {
        this.selectedOkrxBrainstormable = true
        this.submit()
    },
    unmounted() {
        clearInterval(this.timeout);
    }
}
</script>
<style lang="scss" scoped>
.generate-btn {
    width: 250px;
}
</style>