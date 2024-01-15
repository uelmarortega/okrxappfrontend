// components
import BrainVue from '@/components/atomic-design/atoms/icons/customEmojis/Brain.vue'
import ClapVue from '@/components/atomic-design/atoms/icons/customEmojis/Clap.vue'
import ConfettiVue from '@/components/atomic-design/atoms/icons/customEmojis/Confetti.vue'
import DothisVue from '@/components/atomic-design/atoms/icons/customEmojis/Dothis.vue'
import EarVue from '@/components/atomic-design/atoms/icons/customEmojis/Ear.vue'
import FireVue from '@/components/atomic-design/atoms/icons/customEmojis/Fire.vue'
import FistVue from '@/components/atomic-design/atoms/icons/customEmojis/Fist.vue'
import HeartVue from '@/components/atomic-design/atoms/icons/customEmojis/Heart.vue'
import QuestionVue from '@/components/atomic-design/atoms/icons/customEmojis/Question.vue'
import RaiseHandVue from '@/components/atomic-design/atoms/icons/customEmojis/RaiseHand.vue'
import SmileVue from '@/components/atomic-design/atoms/icons/customEmojis/Smile.vue'
import ThumbsUpVue from '@/components/atomic-design/atoms/icons/customEmojis/ThumbsUp.vue'

// stores
import { customEmojiStore } from '@/stores/emoji/custom_emoji'

export default function useCustomEmojis() {

  function getCustomEmojiComponents() {
    return [
      { name: 'Brain', component: BrainVue },
      { name: 'Clap', component: ClapVue },
      { name: 'Party', component: ConfettiVue },
      { name: 'Dothis.to', component: DothisVue },
      { name: 'Ear', component: EarVue },
      { name: 'Fire', component: FireVue },
      { name: 'Fist Bump', component: FistVue },
      { name: 'Love', component: HeartVue },
      { name: 'Raise question', component: QuestionVue },
      { name: 'Hand UP', component: RaiseHandVue },
      { name: 'Smile', component: SmileVue },
      { name: 'Thumbs Up', component: ThumbsUpVue }
    ]
  }

  function getComponent(name: string) {
    return getCustomEmojiComponents().find((i) => i.name == name)?.component
  }

  function getComponentById(id: number) {
    const entry = customEmojiStore().entries.find((entry) => entry.custom_emoji_id === id);
    const componentEntry = getCustomEmojiComponents().find((component) => component.name === entry?.name);
    return componentEntry ? componentEntry.component : null;
  }

  return {
    getComponentById,
    getCustomEmojiComponents,
    getComponent
  }
}
