import { AxiosResponse } from 'axios'
import { $api } from '../api'
import { IExpert } from '../types'

export type TExpertsResponse = Array<Omit<IExpert, 'balance'>>

export class ExpertService {
  static async getExpert(): Promise<AxiosResponse<IExpert>>{
    return $api.get('/experts')
  }

  static async getExperts(): Promise<AxiosResponse<TExpertsResponse>>{
    return $api.get('/experts/list')
  }

  static async saveExpert(body: Partial<IExpert>): Promise<AxiosResponse>{
    return $api.post('/experts', body)
  }
}