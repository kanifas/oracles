import { AxiosResponse } from 'axios'
import { $api } from '../api'
import { ISpecialty, ICategory } from '../types'

export class DataService {
  static async getSpeciality(id: string): Promise<AxiosResponse<ISpecialty>>{
    return $api.get('/specialties/' + id)
  }

  static async getSpecialities(): Promise<AxiosResponse<ISpecialty[]>>{
    return $api.get('/specialties')
  }

  static async getCategory(id: string): Promise<AxiosResponse<ICategory>>{
    return $api.get('/specialties/' + id)
  }

  static async getCategories(): Promise<AxiosResponse<ICategory[]>>{
    return $api.get('/specialties')
  }
}