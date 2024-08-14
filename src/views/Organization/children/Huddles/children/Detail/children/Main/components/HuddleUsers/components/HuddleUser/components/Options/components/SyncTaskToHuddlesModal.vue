<template>
	<Modal ref="syncTaskModal">
		<div class="w-[40rem]">
			<div class="bg-gray-50 p-4 flex justify-between items-center rounded-t">
				<div>
					<h1 class="text-gray-700 text-md font-medium leading-normal capitalize">
						Sync tasks to other huddles
						<span v-tippy="{
							content: 'All task priorities, moving forward, will be synchronized on all selected huddles but the preexisting task priorities will remain as is',
							placement: 'bottom',
							maxWidth: 300
						}">
							<Fa :icon="['fal', 'circle-info']" class="w-3 h-3 align-top text-blue-500" id="task_icon" />
						</span>
					</h1>
				</div>
				<div>
					<button type="button" class="outline-none ring-0 focus:outline-none mr-3" @click.prevent="hide">
						<Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
					</button>
				</div>
			</div>
			<div class="flex flex-col justify-between bg-white rounded-b px-4 pt-4 pb-4 space-y-4 min-h-[350px]">
				<div class="space-y-1">
					<label for="huddle" class="text-[.875rem] leading-normal text-gray-600 font-normal">
						Huddles
					</label>

					<HuddleSearchSelect ref="huddleSelect" id="huddle" :query="huddleQuery" @selected-item="handleSelectHuddle"
						useSlot>
						<template v-slot:default="item">
							<div class="block space-y-1">
								<p class="text-sm">{{ item.name }}</p>
								<p class="text-sm text-gray-500">{{ item.huddle_users.length }} team members</p>
							</div>
						</template>
					</HuddleSearchSelect>

					<div v-if="selectedHuddles.length" class="pt-3 flex flex-col space-y-1">
						<div v-for="huddle in selectedHuddles" :key="huddle.huddle_id"
							class="rounded border inline-block shadow-sm hover:shadow hover:bg-gray-100">
							<div class="flex items-start justify-between p-2">
								<div class="flex flex-col space-y-1 relative">
									<p class="text-sm">{{ huddle.name }}</p>
									<p class="text-sm text-gray-500">{{ huddle.huddle_users?.length }} team members</p>
								</div>
								<div>
									<button type="button" @click="removeHuddle(huddle)">
										<Fa :icon="['fal', 'close']" />
									</button>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div class="mx-auto">
					<button type="button" @click="syncHuddles" :disabled="form.busy"
						class="w-30 px-3 py-2 rounded-2xl text-white text-sm bg-blue-500 hover:bg-blue-800 disabled:bg-blue-300">
						Sync Huddle
					</button>
				</div>
			</div>
		</div>
	</Modal>
</template>

<script setup lang="ts">
//components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import HuddleSearchSelect from '@/components/atomic-design/molecules/HuddleSearchSelect.vue'

//utils
import { ref, computed } from 'vue'

//store
import { huddleStore } from '@/stores/huddle/huddle'
import { huddleUserStore } from '@/stores/huddle/huddle_user'

//types
import { type Huddle } from '@/types/Huddle/Huddle'
import { type HuddleUser } from '@/types/Huddle/HuddleUser';

const abortController: any = ref(null)
const huddleSelect = ref<typeof HuddleSearchSelect>()
const syncTaskModal = ref<typeof Modal | null>(null)
const huddleUser = ref<HuddleUser | null>(null)

const selectedHuddles = ref<Huddle[]>([])

const form = ref(
	new Form({
		'is_synched': null,
		'synched_huddle_ids': null
	})
)

const huddleQuery = computed(() => {
	return {
		user_id: huddleUser.value?.user_id,
		exceptions: [huddleUser.value?.huddle_id],
		except_observer: true
	}
})

function show() {
	syncTaskModal.value?.show()
}

function hide() {
	syncTaskModal.value?.hide()
}

function setHuddleUser(huddle_user: HuddleUser) {
	huddleUser.value = huddle_user

	if (huddleUser.value && huddleUser.value.is_synched) {
		abortController.value = new AbortController()
		huddleStore()
			.get({
				params: {
					huddle_ids: huddleUser.value.synched_huddle_ids,
					eager_loads: ['huddleUsers']
				},
				abort_controller: abortController.value
			})
			.then((data) => {
				if (data.data.length) {
					for (const huddle of data.data) {
						if (notSync(huddle)) {
							selectedHuddles.value.push(huddle)
						}
					}
				}
			})
			.catch((e) => console.error('error fetching huddles', e))
	}
}

function handleSelectHuddle(huddle: Huddle) {
	if (notSync(huddle)) {
		selectedHuddles.value.push(huddle)
	}

	huddleSelect.value?.clear()
}

function removeHuddle(huddle: Huddle) {
	selectedHuddles.value = selectedHuddles.value.filter((h: Huddle) => h.huddle_id !== huddle.huddle_id)
}

function syncHuddles() {
	if (huddleUser.value) {
		form.value.is_synched = selectedHuddles.value.length != 0
		form.value.synched_huddle_ids = selectedHuddles.value.map((huddle: Huddle) => huddle.huddle_id)

		huddleUserStore()
			.patch(huddleUser.value.huddle_user_id, form.value)
			.finally(() => hide())
	}
}

function notSync(huddle: Huddle) {
	return selectedHuddles.value.find((h: Huddle) => h.huddle_id === huddle.huddle_id) == null
}

defineExpose({
	setHuddleUser,
	show,
	hide,
})
</script>