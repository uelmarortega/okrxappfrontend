import type VideoRoomStatus from "@/enum/modules/video_room/VideoRoomStatus"

type VideoRoom = {
  video_room_id: number,
  organization_id: number,
  created_by?: number,
  video_roomable_id: number,
  video_roomable_type: string,

  name: string,
  is_private: boolean,
  passcode: string,
  status: VideoRoomStatus,
  send_guests_to_waiting_room: boolean,
}

export type { VideoRoom }
