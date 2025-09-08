import { AxiosResponse } from 'axios'
import { $api } from '../api'
import { IExpert, IExpertBook, IScheduleRecord } from '../types'

export class ExpertService {
  static async getExpert(): Promise<AxiosResponse<IExpert>>{
    return $api.get('/experts')
  }

  static async getExperts(page?: number, limit?: number): Promise<AxiosResponse<IExpert[]>>{
    if (!page && !limit) {
      return $api.get('/experts/list')
    }
    return $api.get('/experts/list', {
      params: {
        page,
        size: limit
      }
    })
  }

  static async saveExpert(body: Partial<IExpert>): Promise<AxiosResponse>{
    return $api.post('/experts', body)
  }

  static async createScheduleRecord(body: {start: string, end: string}): Promise<AxiosResponse>{
    return $api.post('/experts/schedule', body)
  }

  static async updateScheduleRecord(id: IScheduleRecord['id']): Promise<AxiosResponse>{
    return $api.patch(`/experts/schedule/${id}`)
  }

  static async deleteScheduleRecord(id: IScheduleRecord['id']): Promise<AxiosResponse>{
    return $api.delete(`/experts/schedule/${id}`)
  }

  static async acceptBook(id: IExpertBook['id']): Promise<AxiosResponse>{
    return $api.post(`/experts/acceptRequest/${id}`)
  }

  static async cancelBook(id: IExpertBook['id'], message: string): Promise<AxiosResponse>{
    return $api.post(`/experts/rejectRequest/${id}`, { message })
  }

  static async getCover(id: string): Promise<AxiosResponse>{
    return $api.get(`/experts/photo/${id}`,
      { responseType: 'blob' }// replace this with 'arraybuffer' and response.data will be a buffer)
    )
  }

  static async getAvatar(): Promise<AxiosResponse>{
    return $api.get('/experts/avatar',
      { responseType: 'blob' }// replace this with 'arraybuffer' and response.data will be a buffer)
    )
  }

  static async getAvatarById(id: number): Promise<AxiosResponse>{
    return $api.get(`/experts/avatar/${id}`,
      { responseType: 'blob' }// replace this with 'arraybuffer' and response.data will be a buffer)
    )
  }
}