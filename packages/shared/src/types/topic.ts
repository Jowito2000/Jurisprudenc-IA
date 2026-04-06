export interface Topic {
  id: string
  label: string
  parent_id: string | null
  resolution_count: number
  children?: Topic[]
}
