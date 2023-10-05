type Profile = {
  profile_id: number,
  user_id: number,

  full_name: string,
  first_name: string,
  middle_name: string,
  last_name: string,
  initials: string,
  gender: string,

  birth_day: string|number,
  birth_month: string|number,
  birth_year: string|number,

  role: string,
  mobile_number: string,
}

export type { Profile }
