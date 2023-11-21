type Profile = {
  profile_id: number
  user_id: number
  avatar: string

  full_name: string
  initials: string
  first_name: string
  middle_name: string
  last_name: string
  name_extension: string

  birth_day: string
  birth_month: string
  birth_year: string

  gender: string
  civil_status: string
  citizenship: string
  blood_type: string

  personal_email: string
  mobile_number: string
  phone: string

  role: string
  use_both_address: string
  permanent_address: string
  current_address: string
}

export type { Profile }
