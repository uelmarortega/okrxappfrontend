type VideoRoomUser = {
  video_room_user_id: number,
  organization_id: number,
  video_room_id: number,
  user_id: number,
  created_by?: number,

  name: string,
  role: string,
  status: string,
  is_video_on: boolean,
  is_microphone_on: boolean,
}

export type { VideoRoomUser }
