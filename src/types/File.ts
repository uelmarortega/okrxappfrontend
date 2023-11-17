type File = {
  file_id: number
  organization_id: number
  fileable_id: number
  fileable_type: string

  duration: number
  temporary_url: string
  imagekit_url: string
  thumbnail: string
  name: string
  url: string
  embed_url: string
  route: string
  mime: string
  size: number

  created_at: string
  updated_at: string
}

export type { File }
