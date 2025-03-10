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

  static async getCover(id: number | string): Promise<AxiosResponse>{
    return $api.get(`/experts/photo/${id}`,
      { responseType: 'blob' }// replace this with 'arraybuffer' and response.data will be a buffer)
    ) 
  }

  static async getAvatar(id: number | string): Promise<AxiosResponse>{
    return $api.get(`/experts/avatar/${id}`,
      { responseType: 'blob' }// replace this with 'arraybuffer' and response.data will be a buffer)
    ) 
  }
}