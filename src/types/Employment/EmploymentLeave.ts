type EmploymentLeave = {
    employment_leave_id: number
    user_id: number
    leave_type: string
    units: string
    next_accrual: string
    earned: string
    approved: number 
    balance: number
    pending_approval: string
  }
  
  export type { EmploymentLeave }
