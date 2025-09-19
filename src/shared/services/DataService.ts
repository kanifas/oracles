import { AxiosResponse } from 'axios'
import { $api } from '../api'
import { TExpertsMetaData } from '../types'

export class DataService {
  static async fetchMeta(): Promise<AxiosResponse<TExpertsMetaData>>{
    return $api.get('/meta')
  }
}