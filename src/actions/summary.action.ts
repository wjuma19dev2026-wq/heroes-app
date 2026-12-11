import axiosClient from '@/api/axiosClient'
import type { SumarryResponse } from '@/interfaces/summary-response.interface'


export const getSummary = async () => {
  const { data } = await axiosClient.get<SumarryResponse>('/heroes/summary')
  return data
}
