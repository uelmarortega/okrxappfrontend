import GoTeamRetroIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/GoTeamRetro/GoTeamRetroIcon.vue'
import WhatCouldImproveIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/GoTeamRetro/WhatCouldImprove.vue'
import WhatWentBadlyIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/GoTeamRetro/WhatWentBadly.vue'
import GoTeamRetroWhatWentWellIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/GoTeamRetro/WhatWentWell.vue'
import StartStopContinueIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/StartStopContinue/StartStopContinueIcon.vue'
import ContinueIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/StartStopContinue/Continue.vue'
import StartIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/StartStopContinue/Start.vue'
import StopIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/StartStopContinue/Stop.vue'
import WhatWentWellIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/WhatWentWell/WhatWentWellIcon.vue'
import ImproveIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/WhatWentWell/Improve.vue'
import NotWellIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/WhatWentWell/NotWell.vue'
import WentWellIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/WhatWentWell/WentWell.vue'
import FourLIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/4L/FourLIcon.vue'
import LackedIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/4L/Lacked.vue'
import LearnedIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/4L/Learned.vue'
import LikedIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/4L/Liked.vue'
import LongedIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/4L/Longed.vue'
import GladSadMadIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/GladSadMad/GladSadMadIcon.vue'
import GladIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/GladSadMad/Glad.vue'
import SadIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/GladSadMad/Sad.vue'
import MadIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/GladSadMad/Mad.vue'
import ChildhoodBlockIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/ChildhoodBlock/ChildhoodBlockIcon.vue'
import BuildingValueIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/ChildhoodBlock/BuildingValue.vue'
import HeartfeltPraisesIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/ChildhoodBlock/HeartfeltPraises.vue'
import SolidFoundationsIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/ChildhoodBlock/SolidFoundations.vue'
import WatchYourStepIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/ChildhoodBlock/WatchYourStep.vue'
import TheVoyageIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/TheVoyage/TheVoyageIcon.vue'
import DestinationIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/TheVoyage/Destination.vue'
import DragWeightIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/TheVoyage/DragWeight.vue'
import FavorableWindsIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/TheVoyage/FavorableWinds.vue'
import HiddenReefsIcon from '@/components/atomic-design/atoms/icons/retrospective/Formats/TheVoyage/HiddenReefs.vue'

import { markRaw } from 'vue'

export const retroFormats: Array<any> = [
  {
    name: 'GoTeam Retro',
    description:
      'Lead the team to high trust conversations and practice the 13 Behaviors of Trust.',
    icon: markRaw(GoTeamRetroIcon),
    tabs: [
      { name: 'What went well?', icon: markRaw(GoTeamRetroWhatWentWellIcon) },
      { name: 'What could be improved?', icon: markRaw(WhatCouldImproveIcon) },
      { name: 'What did not work?', icon: markRaw(WhatWentBadlyIcon) }
    ]
  },
  {
    name: 'Start, Stop, Continue',
    description:
      'Help your team members identify what they need to start doing, stop doing and continue to become even more effective.',
    icon: markRaw(StartStopContinueIcon),
    tabs: [
      { name: 'Start', icon: markRaw(StartIcon) },
      { name: 'Stop', icon: markRaw(StopIcon) },
      { name: 'Continue', icon: markRaw(ContinueIcon) }
    ]
  },
  {
    name: 'What went well?',
    description:
      'Revisit the recent sprint and ask what were the positive and negative elements. Highly recommended for new teams!',
    icon: markRaw(WhatWentWellIcon),
    tabs: [
      { name: 'What went well?', icon: markRaw(WentWellIcon) },
      { name: 'What could be improved?', icon: markRaw(ImproveIcon) },
      { name: "What didn't work?", icon: markRaw(NotWellIcon) }
    ]
  },
  {
    name: '4Ls',
    description:
      'Let your team members share what they liked, learned, lacked, or longed for during your recent sprint.',
    icon: markRaw(FourLIcon),
    tabs: [
      { name: 'Liked', icon: markRaw(LikedIcon) },
      { name: 'Learned', icon: markRaw(LearnedIcon) },
      { name: 'Lacked', icon: markRaw(LackedIcon) },
      { name: 'Longed For', icon: markRaw(LongedIcon) }
    ]
  },
  {
    name: 'Glad, Sad, Mad',
    description:
      'Let your team members share their feelings about what made them glad, sad, or mad.',
    icon: markRaw(GladSadMadIcon),
    tabs: [
      { name: 'Glad', icon: markRaw(GladIcon) },
      { name: 'Sad', icon: markRaw(SadIcon) },
      { name: 'Mad', icon: markRaw(MadIcon) }
    ]
  },
  {
    name: 'The Voyage',
    description:
      'The Voyage is an interactive exercise the helps teams reflect on progress towards their goal. It uses symbols like a destination for the objective, favorable winds for progress factors, drag weight for obstacles, and hidden reefs for potential challenges.',
    icon: markRaw(TheVoyageIcon),
    tabs: [
      { name: 'Destination', icon: markRaw(DestinationIcon) },
      { name: 'Favorable Winds', icon: markRaw(FavorableWindsIcon) },
      { name: 'Drag Weight', icon: markRaw(DragWeightIcon) },
      { name: 'Hidden Reefs', icon: markRaw(HiddenReefsIcon) }
    ]
  },
  {
    name: 'Childhood Blocks',
    description:
      'Unleash the nostalgia of your childhood and leverage the concept of building blocks to conduct a retrospective that focuses on enhancing the continuous delivery of value by your team.',
    icon: markRaw(ChildhoodBlockIcon),
    tabs: [
      { name: 'Solid Foundations', icon: markRaw(SolidFoundationsIcon) },
      { name: 'Building Value', icon: markRaw(BuildingValueIcon) },
      { name: 'Watch Your Step', icon: markRaw(WatchYourStepIcon) },
      { name: 'Heartfelt Praise', icon: markRaw(HeartfeltPraisesIcon) }
    ]
  }
]
