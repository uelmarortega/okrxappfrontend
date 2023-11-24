interface Data {
  [key: string]: any
}

type Notification = {
    notification_id: string
    notifiable_type: string
    data: Data
    type: string
    read_at: string
   
    created_at: string
    updated_at: string
  }
  
  export type { Notification }
  