import { AxiosResponse } from 'axios'
import { $api } from '../api'
import { IMeta } from '../types'

export class DataService {

  // static async fetchMeta(): Promise<AxiosResponse<ICategory[]>>{
  //   return $api.get('/meta')
  // }
  static async fetchMeta(): Promise<AxiosResponse<IMeta>>{
    return $api.get('/meta')
  }
}