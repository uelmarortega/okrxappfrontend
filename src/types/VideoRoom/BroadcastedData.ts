type BroadcastedData = {
  id?: string,
  user_id?: number,
  type: 'encouragement_emoji' | 'manifesto',
  remove?: boolean,
  seconds_to_expire?: number

  data?: any
}

export type { BroadcastedData }
