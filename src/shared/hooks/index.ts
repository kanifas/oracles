import useSwr from 'swr'
import axios /*, { AxiosError }*/ from 'axios'
import CONSTS from '@/shared/const'

export function useUser () {
  const { data, error, isLoading } = useSwr(
    CONSTS.API.GET_CLIENT,
    async () => await axios.get(CONSTS.API.GET_CLIENT)
  )

  return {
      user: data,
      isLoading,
      isError: error
  }
}