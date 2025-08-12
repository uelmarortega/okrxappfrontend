type BroadcastedData = {
  id?: string
  user_id?: number
  type: 'encouragement_emoji' | 'manifesto' | 'mute_user_microphone' | 'request_unmute_user_microphone'
  remove?: boolean
  seconds_to_expire?: number,
  video_room_id?: number,

  data?: any
}

export type { BroadcastedData }
