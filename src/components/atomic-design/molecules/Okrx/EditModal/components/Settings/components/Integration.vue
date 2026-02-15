<template>
  <div class="flex flex-col mt-3 p-3 bg-white rounded border dark:bg-black-800 dark:border-gray-600" v>
    <h1 class="font-semibold text-lg dark:text-white">Integration</h1>
    <p class="text-base dark:text-black-400">Connect this scoreboard to other <b>Multiplai</b> tools</p>
    <div class="flex flex-col mt-4">
      <div
        v-for="provider in providers" :key="provider.name">
        <div v-if="(!isSystemOnlyIntegrationActive && !provider.is_only_system_integration) || provider.is_active" class="flex items-center justify-between rounded bg-gray-100/50 p-3 border border-100 dark:border-gray-600">
          <div>
            <h2 class="font-semibold text-[15px] text-blue-500 dark:text-white">{{ provider.name }}</h2>
            <p class="text-base dark:text-black-400">{{ provider.description }}</p>
          </div>
          <div>
            <div v-if="isNotConnected(provider)">
              <Button :disabled="form.busy" @click="connect(provider)" size="md" variant="primary">
                <Spinner color="purple" v-if="form.busy" class="inline-block mr-2" />
                Connect
              </Button>
            </div>
            <div v-else>
              <p v-if="isAlreadyConnectedToOtherScoreboard(provider)" class="text-base text-right dark:text-black-400">
                Already connected to another scoreboard
              </p>
              <Button v-else-if="!provider.is_only_system_integration" :disabled="form.busy" @click="disconnect(provider)" size="md" variant="danger">
                <Spinner color="purple" v-if="false" class="inline-block mr-2" />
                Disconnect
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import type { Okrx } from '@/types/Okrx/Okrx'
import { type PropType, computed, ref, onMounted } from 'vue'

// common components
import Button from '@/components/atomic-design/atoms/Button.vue'
import { Spinner } from 'flowbite-vue'

// enum
import OkrxIntegrationProvider from '@/enum/modules/okrx/OkrxIntegrationProvider'

// stores
import { okrxIntegrationStore } from '@/stores/okrx/okrx_integration'

type Provider = {
  name: string
  provider: OkrxIntegrationProvider
  description: string
}

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

const form = ref<Form>(
  new Form({
    okrx_id: null,
    provider: null
  })
)

const integrations = computed(() => {
  return okrxIntegrationStore().entries.filter(integration => integration.okrx_id === props.okrx.okrx_id)
})

const providers = computed(() => {
  return [
    {
      name: 'AI Command Room Value Impact',
      provider: OkrxIntegrationProvider.CommandRoomValueImpact,
      description: 'Track your AI Command Room Value Impact. This is a system-only integration and cannot be disconnected.',
      is_only_system_integration: true,
      is_active: integrations.value.find((i) => i.provider === OkrxIntegrationProvider.CommandRoomValueImpact) != null
    },
    {
      name: 'Deep Work Zone',
      provider: OkrxIntegrationProvider.DeepWorkZone,
      description: 'Track your Deep Work Zone sessions',
    },
    {
      name: 'AI Command Room AI Agent Execution Tracking',
      provider: OkrxIntegrationProvider.CommandRoomAIAgentTracking,
      description: 'Track your AI Command Room AI Agent Execution Tracking. This is a system-only integration and cannot be disconnected.',
      is_only_system_integration: true,
      is_active: integrations.value.find((i) => i.provider === OkrxIntegrationProvider.CommandRoomAIAgentTracking) != null
    },
    {
      name: 'AI Command Room Backlog Tracking',
      provider: OkrxIntegrationProvider.CommandRoomBacklogTracking,
      description: 'Track Deep Optimization Process Improvement Project Ideas in AI Command Room. This is a system-only integration and cannot be disconnected.',
      is_only_system_integration: true,
      is_active: integrations.value.find((i) => i.provider === OkrxIntegrationProvider.CommandRoomBacklogTracking) != null
    }
  ]
})

const isSystemOnlyIntegrationActive = computed(() => providers.value.find(i => i.is_only_system_integration && i.is_active) != null)

function isNotConnected(provider: Provider) {
  return integrations.value.find((i) => i.provider === provider.provider) == null
}

function isAlreadyConnectedToOtherScoreboard(provider: Provider) {
  return integrations.value.find((i) => i.provider === provider.provider && i.okrx_id !== props.okrx.okrx_id) != null
}

function connect(provider: Provider) {
  form.value.okrx_id = props.okrx.okrx_id
  form.value.provider = provider.provider

  okrxIntegrationStore().post(form.value)
    .then(() => {
      toast.success(`Connected to ${provider.name}.`)
    })
    .catch(() => {
      toast.error(`Failed to connect to ${provider.name}.`)
    })
}

function disconnect(provider: Provider) {
  const integration = integrations.value.find((i) => i.provider === provider.provider)

  if (!integration) {
    toast.error(`${provider.name} not found.`)
    return
  }

  okrxIntegrationStore().delete(integration.okrx_integration_id)
    .then(() => {
      toast.success(`Disconnected from ${provider.name}.`)
    })
    .catch(() => {
      toast.error(`Failed to disconnect from ${provider.name}.`)
    })
}

onMounted(() => {
  console.log(okrxIntegrationStore().entries)
})
</script>