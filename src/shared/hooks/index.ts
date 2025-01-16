import useSwr from 'swr'
import axios /*, { AxiosError }*/ from 'axios'
import { API } from '@/shared/const'

export function useUser () {
  const { data, error, isLoading } = useSwr(
    API.GET_CLIENT,
    async () => await axios.get(API.GET_CLIENT)
  )

  return {
      user: data,
      isLoading,
      isError: error
  }
}