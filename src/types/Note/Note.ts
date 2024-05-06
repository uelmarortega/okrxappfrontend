import type NotePrivacy from '@/enum/modules/note/NotePrivacy'
import type {Huddle} from '@/types/modules/huddle/Huddle'
import type { Session } from '@/types/modules/session/Session'

type Note = {
  note_id: number
  noteable_id: number
  noteable_type: string
  created_by?: number

  title: string
  text: string
  order: number
  privacy: NotePrivacy

  created_at: string
  updated_at: string

  huddle?: Huddle
  session?: Session
}

export type { Note }
