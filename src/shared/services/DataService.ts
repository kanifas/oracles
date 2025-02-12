import { AxiosResponse } from 'axios'
import { $api } from '../api'
import { ISpecialty, ICategory } from '../types'

export class DataService {
  static async getSpecialities(): Promise<AxiosResponse<ISpecialty[]>>{
    return $api.get('/specialties')
  }

  static async getCategories(): Promise<AxiosResponse<ICategory[]>>{
    return $api.get('/categories')
  }
}