import { AxiosResponse } from 'axios'
import { $api } from '../api'
import { TRole } from '../types'

export type TLoginResponse =
  { success: boolean,  role: TRole } & {success: boolean,  message: string}

export class AuthService {
  static async login(phone: string, code?: string): Promise<AxiosResponse<TLoginResponse>>{
    return $api.post('/login', code ? { phone, code } : { phone })
  }

  static async logout(): Promise<AxiosResponse>{
    return $api.get('/logout')
  }
}