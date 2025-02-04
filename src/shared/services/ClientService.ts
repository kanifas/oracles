import { AxiosResponse } from 'axios'
import { $api } from '../api'
import { IClient } from '../types'

export class ClientService {
  static async getClient(): Promise<AxiosResponse<IClient>>{
    return $api.get('/clients')
  }

  static async logout(): Promise<AxiosResponse>{
    return $api.get('/logout')
  }

  static async saveClient(body: Partial<IClient>): Promise<AxiosResponse>{
    return $api.post('/clients', body)
  }
}